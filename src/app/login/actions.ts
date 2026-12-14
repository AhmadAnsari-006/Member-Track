'use server'

import { prisma } from '@/lib/prisma'
import { verifyPassword, createSession, validatePasswordStrength } from '@/lib/auth'
import { verifyTOTP } from '@/lib/totp'
import { logAudit, logPermissionDenied } from '@/lib/audit'
import { rateLimit, getClientIP } from '@/lib/rate-limit'
import { loginSchema, LoginInput } from '@/lib/validation'
import { AuditAction } from '@prisma/client'
import { headers } from 'next/headers'

export async function login(data: LoginInput) {
  const headersList = await headers()
  const ipAddress = getClientIP(headersList)

  // Validate input
  const validationResult = loginSchema.safeParse(data)
  if (!validationResult.success) {
    return { success: false, error: 'Invalid input' }
  }

  const { email, password, totpCode } = validationResult.data

  // Rate limit by IP
  const ipRateLimit = rateLimit(`login:${ipAddress}`, 5, 15 * 60 * 1000)
  if (!ipRateLimit.allowed) {
    return { success: false, error: 'Too many login attempts. Please try again later.' }
  }

  // Rate limit by email
  const emailRateLimit = rateLimit(`login:${email.toLowerCase()}`, 5, 15 * 60 * 1000)
  if (!emailRateLimit.allowed) {
    return { success: false, error: 'Too many login attempts. Please try again later.' }
  }

  // Find user
  const user = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
  })

  if (!user) {
    // Log failure without revealing user existence
    await logAudit({
      userId: 'unknown',
      action: AuditAction.LOGIN_FAILURE,
      details: `Email: ${email}`,
      ipAddress,
    })
    return { success: false, error: 'Invalid credentials' }
  }

  if (!user.isActive) {
    await logAudit({
      userId: user.id,
      action: AuditAction.LOGIN_FAILURE,
      details: 'Account deactivated',
      ipAddress,
    })
    return { success: false, error: 'Invalid credentials' }
  }

  // Verify password
  const passwordValid = await verifyPassword(user.passwordHash, password)
  if (!passwordValid) {
    await logAudit({
      userId: user.id,
      action: AuditAction.LOGIN_FAILURE,
      details: 'Invalid password',
      ipAddress,
    })
    return { success: false, error: 'Invalid credentials' }
  }

  // Account verification gate (checked only after the password is correct,
  // so account status is never revealed to someone guessing passwords).
  // Self-signed-up accounts are PENDING until an ADMIN or HEAD approves them.
  if (user.status === 'PENDING') {
    await logAudit({
      userId: user.id,
      action: AuditAction.LOGIN_FAILURE,
      details: 'Account awaiting verification',
      ipAddress,
    })
    return {
      success: false,
      error: 'Your account is awaiting verification by an Admin or Head. You will be able to sign in once it is approved.',
    }
  }

  if (user.status === 'REJECTED') {
    await logAudit({
      userId: user.id,
      action: AuditAction.LOGIN_FAILURE,
      details: 'Account rejected',
      ipAddress,
    })
    return {
      success: false,
      error: 'Your account request was rejected. Please contact an Admin or Head.',
    }
  }

  // Check TOTP if enabled
  if (user.totpEnabled) {
    if (!totpCode) {
      return { success: false, requiresTOTP: true, error: '2FA code required' }
    }

    if (!user.totpSecret) {
      return { success: false, error: '2FA configuration error' }
    }

    const totpValid = verifyTOTP(totpCode, user.totpSecret)
    if (!totpValid) {
      await logAudit({
        userId: user.id,
        action: AuditAction.LOGIN_FAILURE,
        details: 'Invalid TOTP code',
        ipAddress,
      })
      return { success: false, error: 'Invalid 2FA code' }
    }
  }

  // Create session
  await createSession(user.id)

  // Update last login
  await prisma.user.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  })

  // Log success
  await logAudit({
    userId: user.id,
    actorId: user.id,
    action: AuditAction.LOGIN_SUCCESS,
    ipAddress,
  })

  // Clear rate limit on successful login
  // (In production with Redis, you'd clear the key)

  return {
    success: true,
    forcePasswordChange: user.forcePasswordChange,
  }
}
