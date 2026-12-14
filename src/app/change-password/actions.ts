'use server'

import { prisma } from '@/lib/prisma'
import { getSession, verifyPassword, hashPassword, validatePasswordStrength, destroyAllSessions } from '@/lib/auth'
import { logAudit } from '@/lib/audit'
import { changePasswordSchema, ChangePasswordInput } from '@/lib/validation'
import { AuditAction } from '@prisma/client'
import { headers } from 'next/headers'

export async function changePassword(data: ChangePasswordInput) {
  const headersList = await headers()
  const ipAddress = getClientIP(headersList)

  // Validate input
  const validationResult = changePasswordSchema.safeParse(data)
  if (!validationResult.success) {
    return { success: false, error: validationResult.error.errors[0]?.message ?? 'Invalid input' }
  }

  const { currentPassword, newPassword, confirmPassword } = validationResult.data

  // Get current session
  const session = await getSession()
  if (!session) {
    return { success: false, error: 'Not authenticated' }
  }

  // Get user
  const user = await prisma.user.findUnique({
    where: { id: session.id },
  })

  if (!user) {
    return { success: false, error: 'User not found' }
  }

  // Verify current password
  const passwordValid = await verifyPassword(user.passwordHash, currentPassword)
  if (!passwordValid) {
    await logAudit({
      userId: user.id,
      actorId: user.id,
      action: AuditAction.PASSWORD_CHANGED,
      details: 'Failed: Invalid current password',
      ipAddress,
    })
    return { success: false, error: 'Current password is incorrect' }
  }

  // Validate new password strength
  const strengthCheck = validatePasswordStrength(newPassword)
  if (!strengthCheck.valid) {
    return { success: false, error: strengthCheck.error }
  }

  // Hash new password
  const newPasswordHash = await hashPassword(newPassword)

  // Update password
  await prisma.user.update({
    where: { id: user.id },
    data: {
      passwordHash: newPasswordHash,
      forcePasswordChange: false,
    },
  })

  // Log success
  await logAudit({
    userId: user.id,
    actorId: user.id,
    action: AuditAction.PASSWORD_CHANGED,
    ipAddress,
  })

  // Destroy all other sessions (force re-login on other devices)
  await destroyAllSessions(user.id)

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
