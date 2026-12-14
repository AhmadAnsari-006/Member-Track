import { cookies } from 'next/headers'
import { prisma } from './prisma'
import bcrypt from 'bcryptjs'
import { SessionUser } from '@/types'

const SESSION_COOKIE_NAME = 'session'
const SESSION_EXPIRY_HOURS = 24
const SESSION_IDLE_TIMEOUT_MINUTES = 30

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(hash: string, password: string): Promise<boolean> {
  try {
    return await bcrypt.compare(password, hash)
  } catch {
    return false
  }
}

export async function createSession(userId: string): Promise<string> {
  const token = generateSecureToken()
  const expiresAt = new Date(Date.now() + SESSION_EXPIRY_HOURS * 60 * 60 * 1000)

  await prisma.session.create({
    data: {
      userId,
      token,
      expiresAt,
    },
  })

  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    expires: expiresAt,
    path: '/',
  })

  return token
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value

  if (!token) {
    return null
  }

  const session = await prisma.session.findUnique({
    where: { token },
    include: { user: true },
  })

  if (!session || session.expiresAt < new Date()) {
    // Session expired
    await prisma.session.delete({ where: { token } }).catch(() => {})
    return null
  }

  // Update session expiry on activity (sliding session)
  const newExpiresAt = new Date(Date.now() + SESSION_IDLE_TIMEOUT_MINUTES * 60 * 1000)
  await prisma.session.update({
    where: { token },
    data: { expiresAt: newExpiresAt },
  })

  return {
    id: session.user.id,
    email: session.user.email,
    name: session.user.name,
    role: session.user.role,
    status: session.user.status,
    forcePasswordChange: session.user.forcePasswordChange,
    totpEnabled: session.user.totpEnabled,
  }
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value

  if (token) {
    await prisma.session.delete({ where: { token } }).catch(() => {})
  }

  cookieStore.delete(SESSION_COOKIE_NAME)
}

export async function destroyAllSessions(userId: string): Promise<void> {
  await prisma.session.deleteMany({
    where: { userId },
  })
}

function generateSecureToken(): string {
  const array = new Uint8Array(32)
  crypto.getRandomValues(array)
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('')
}

// Common passwords list (simplified - expand as needed)
const COMMON_PASSWORDS = [
  'password', '123456', '12345678', 'qwerty', 'abc123',
  'monkey', 'master', 'dragon', '111111', 'baseball',
  'iloveyou', 'trustno1', 'sunshine', 'princess', 'admin',
  'welcome', 'shadow', 'ashley', 'football', 'jesus',
  'michael', 'ninja', 'mustang', 'password1', 'password123',
]

export function isCommonPassword(password: string): boolean {
  return COMMON_PASSWORDS.includes(password.toLowerCase())
}

export function validatePasswordStrength(password: string): { valid: boolean; error?: string } {
  if (password.length < 6) {
    return { valid: false, error: 'Password must be at least 6 characters long' }
  }

  // Letters are required, plus a number (alphanumeric) or a special character
  if (!/[A-Za-z]/.test(password)) {
    return { valid: false, error: 'Password must include letters' }
  }
  if (!/\d/.test(password) && !/[^A-Za-z0-9]/.test(password)) {
    return { valid: false, error: 'Password must include a number or a special character (e.g. @#$%)' }
  }

  if (isCommonPassword(password)) {
    return { valid: false, error: 'Please choose a stronger password' }
  }

  return { valid: true }
}
