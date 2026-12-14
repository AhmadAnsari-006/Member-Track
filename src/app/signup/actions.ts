'use server'

import { prisma } from '@/lib/prisma'
import { hashPassword, validatePasswordStrength } from '@/lib/auth'
import { rateLimit } from '@/lib/rate-limit'
import { signupSchema, SignupInput } from '@/lib/validation'

/**
 * Self-signup. Creates the account with status PENDING — the user cannot
 * sign in until an ADMIN or HEAD approves it on the Verify Users page
 * (/verify-users). No session is created here.
 */
export async function signUp(data: SignupInput) {
  const validationResult = signupSchema.safeParse(data)
  if (!validationResult.success) {
    return { success: false, error: validationResult.error.errors[0]?.message ?? 'Invalid input' }
  }

  const { name, email, role, password } = validationResult.data
  const normalizedEmail = email.toLowerCase()

  const limit = rateLimit(`signup:${normalizedEmail}`, 5, 15 * 60 * 1000)
  if (!limit.allowed) {
    return { success: false, error: 'Too many signup attempts. Please try again later.' }
  }

  const strengthCheck = validatePasswordStrength(password)
  if (!strengthCheck.valid) {
    return { success: false, error: strengthCheck.error }
  }

  const existingUser = await prisma.user.findUnique({ where: { email: normalizedEmail } })
  if (existingUser) {
    return {
      success: false,
      error:
        existingUser.status === 'PENDING'
          ? 'An account with this email is already waiting for verification. Please wait for an Admin or Head to approve it.'
          : existingUser.status === 'REJECTED'
            ? 'This email was previously rejected. Please contact an Admin or Head.'
            : 'An account with this email already exists. Please sign in.',
    }
  }

  const passwordHash = await hashPassword(password)

  await prisma.user.create({
    data: {
      name: name.trim(),
      email: normalizedEmail,
      role,
      passwordHash,
      // Self-chosen password, so no forced change on first login.
      // Status stays PENDING until an ADMIN/HEAD approves (login is gated).
      forcePasswordChange: false,
      status: 'PENDING',
    },
  })

  return { success: true }
}
