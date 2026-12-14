import { z } from 'zod'

// Password policy: at least 6 characters; letters required, plus a number
// (alphanumeric) or a special character. Keep in sync with
// validatePasswordStrength() in src/lib/auth.ts.
export const passwordSchema = z
  .string()
  .min(6, 'Password must be at least 6 characters')
  .regex(/[A-Za-z]/, 'Password must include letters')
  .regex(/(\d|[^A-Za-z0-9])/, 'Password must include a number or a special character (e.g. @#$%)')

export const PASSWORD_HINT = 'At least 6 characters — letters plus numbers or special characters (@#$%)'

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
  totpCode: z.string().optional(),
})

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: passwordSchema,
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

export const createUserSchema = z.object({
  email: z.string().email('Invalid email address'),
  name: z.string().min(1, 'Name is required'),
  role: z.enum(['ADMIN', 'HEAD', 'MB', 'GB']),
  password: passwordSchema,
})

export const updateUserSchema = z.object({
  name: z.string().min(1, 'Name is required').optional(),
  role: z.enum(['ADMIN', 'HEAD', 'MB', 'GB']).optional(),
  isActive: z.boolean().optional(),
})

export const resetPasswordSchema = z.object({
  newPassword: passwordSchema,
})

// Self-signup: the account stays PENDING until an ADMIN or HEAD approves it.
// Role is the requested role (ADMIN cannot be self-requested).
export const signupSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  role: z.enum(['GB', 'MB', 'HEAD']),
  password: passwordSchema,
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

export const enableTOTPSchema = z.object({
  token: z.string().length(6, 'TOTP code must be 6 digits'),
})

export const verifyTOTPSchema = z.object({
  token: z.string().length(6, 'TOTP code must be 6 digits'),
})

export type LoginInput = z.infer<typeof loginSchema>
export type SignupInput = z.infer<typeof signupSchema>
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>
export type CreateUserInput = z.infer<typeof createUserSchema>
export type UpdateUserInput = z.infer<typeof updateUserSchema>
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>
export type EnableTOTPInput = z.infer<typeof enableTOTPSchema>
export type VerifyTOTPInput = z.infer<typeof verifyTOTPSchema>
