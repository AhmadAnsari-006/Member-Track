'use server'

import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'
import { hashPassword, validatePasswordStrength, destroyAllSessions } from '@/lib/auth'
import { logAudit, logPermissionDenied } from '@/lib/audit'
import { createUserSchema, updateUserSchema, resetPasswordSchema } from '@/lib/validation'
import { AuditAction, Role } from '@prisma/client'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'

export async function getUsers() {
  const session = await getSession()
  if (!session || session.role !== Role.ADMIN) {
    throw new Error('Unauthorized')
  }

  return prisma.user.findMany({
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      status: true,
      isActive: true,
      forcePasswordChange: true,
      totpEnabled: true,
      createdAt: true,
    },
    orderBy: { createdAt: 'desc' },
  })
}

export async function createUser(data: { email: string; name: string; role: string; password: string }) {
  const headersList = await headers()
  const ipAddress = getClientIP(headersList)
  const session = await getSession()

  if (!session || session.role !== Role.ADMIN) {
    await logPermissionDenied({
      userId: session?.id || 'unknown',
      actorId: session?.id,
      details: 'Attempted to create user without ADMIN role',
      ipAddress,
    })
    return { success: false, error: 'Unauthorized' }
  }

  const validationResult = createUserSchema.safeParse(data)
  if (!validationResult.success) {
    return { success: false, error: validationResult.error.errors[0]?.message ?? 'Invalid input' }
  }

  const { email, name, role, password } = validationResult.data

  // Check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
  })

  if (existingUser) {
    return { success: false, error: 'User already exists' }
  }

  // Validate password strength
  const strengthCheck = validatePasswordStrength(password)
  if (!strengthCheck.valid) {
    return { success: false, error: strengthCheck.error }
  }

  // Hash password
  const passwordHash = await hashPassword(password)

  // Create user
  const user = await prisma.user.create({
    data: {
      email: email.toLowerCase(),
      name,
      role: role as Role,
      passwordHash,
      forcePasswordChange: true,
    },
  })

  // Log action
  await logAudit({
    userId: user.id,
    actorId: session.id,
    action: AuditAction.USER_CREATED,
    details: `Created user with role ${role}`,
    ipAddress,
  })

  return { success: true }
}

export async function updateUser(userId: string, data: { name?: string; role?: string; isActive?: boolean }) {
  const headersList = await headers()
  const ipAddress = getClientIP(headersList)
  const session = await getSession()

  if (!session || session.role !== Role.ADMIN) {
    await logPermissionDenied({
      userId: session?.id || 'unknown',
      actorId: session?.id,
      details: 'Attempted to update user without ADMIN role',
      ipAddress,
    })
    return { success: false, error: 'Unauthorized' }
  }

  const validationResult = { success: true }
  const updates: any = {}

  if (data.name) updates.name = data.name
  if (data.role !== undefined) updates.role = data.role as Role
  if (data.isActive !== undefined) updates.isActive = data.isActive

  // Prevent demoting the last active admin
  if (data.role !== undefined && data.role !== Role.ADMIN) {
    const targetUser = await prisma.user.findUnique({ where: { id: userId } })
    if (targetUser?.role === Role.ADMIN) {
      const activeAdminCount = await prisma.user.count({
        where: { role: Role.ADMIN, isActive: true },
      })
      if (activeAdminCount <= 1) {
        return { success: false, error: 'Cannot demote the last active admin' }
      }
    }
  }

  // Prevent deactivating the last active admin
  if (data.isActive === false) {
    const targetUser = await prisma.user.findUnique({ where: { id: userId } })
    if (targetUser?.role === Role.ADMIN) {
      const activeAdminCount = await prisma.user.count({
        where: { role: Role.ADMIN, isActive: true },
      })
      if (activeAdminCount <= 1) {
        return { success: false, error: 'Cannot deactivate the last active admin' }
      }
    }
  }

  await prisma.user.update({
    where: { id: userId },
    data: updates,
  })

  // The header shows the signed-in user's name from the (app) layout.
  // If this edited user is the signed-in user, revalidate the layout so
  // the header name updates immediately (the name itself is read fresh
  // from the DB on every getSession() call — it is not stored in a cookie).
  revalidatePath('/', 'layout')

  // Log action
  await logAudit({
    userId,
    actorId: session.id,
    action: data.role !== undefined ? AuditAction.ROLE_CHANGED : AuditAction.USER_DEACTIVATED,
    details: JSON.stringify(updates),
    ipAddress,
  })

  return { success: true }
}

export async function resetUserPassword(userId: string, data: { newPassword: string }) {
  const headersList = await headers()
  const ipAddress = getClientIP(headersList)
  const session = await getSession()

  if (!session || session.role !== Role.ADMIN) {
    await logPermissionDenied({
      userId: session?.id || 'unknown',
      actorId: session?.id,
      details: 'Attempted to reset password without ADMIN role',
      ipAddress,
    })
    return { success: false, error: 'Unauthorized' }
  }

  const validationResult = resetPasswordSchema.safeParse(data)
  if (!validationResult.success) {
    return { success: false, error: validationResult.error.errors[0]?.message ?? 'Invalid input' }
  }

  const { newPassword } = validationResult.data

  // Validate password strength
  const strengthCheck = validatePasswordStrength(newPassword)
  if (!strengthCheck.valid) {
    return { success: false, error: strengthCheck.error }
  }

  // Hash new password
  const passwordHash = await hashPassword(newPassword)

  // Update password and force change
  await prisma.user.update({
    where: { id: userId },
    data: {
      passwordHash,
      forcePasswordChange: true,
    },
  })

  // Destroy all sessions for this user
  await destroyAllSessions(userId)

  // Log action
  await logAudit({
    userId,
    actorId: session.id,
    action: AuditAction.PASSWORD_RESET,
    ipAddress,
  })

  return { success: true }
}

function getClientIP(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for')
  const realIP = headers.get('x-real-ip')

  if (forwarded) {
    return forwarded.split(',')[0].trim()
  }

  if (realIP) {
    return realIP
  }

  return 'unknown'
}
