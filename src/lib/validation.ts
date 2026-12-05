import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
  totpCode: z.string().optional(),
})

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(12, 'Password must be at least 12 characters'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

export const createUserSchema = z.object({
  email: z.string().email('Invalid email address'),
  name: z.string().min(1, 'Name is required'),
  role: z.enum(['ADMIN', 'HEAD', 'MB', 'GB']),
  password: z.string().min(12, 'Password must be at least 12 characters'),
})

export const updateUserSchema = z.object({
  name: z.string().min(1, 'Name is required').optional(),
  role: z.enum(['ADMIN', 'HEAD', 'MB', 'GB']).optional(),
  isActive: z.boolean().optional(),
})

export const resetPasswordSchema = z.object({
  newPassword: z.string().min(12, 'Password must be at least 12 characters'),
})

export const enableTOTPSchema = z.object({
  token: z.string().length(6, 'TOTP code must be 6 digits'),
})

export const verifyTOTPSchema = z.object({
  token: z.string().length(6, 'TOTP code must be 6 digits'),
})

export type LoginInput = z.infer<typeof loginSchema>
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>
export type CreateUserInput = z.infer<typeof createUserSchema>
export type UpdateUserInput = z.infer<typeof updateUserSchema>
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>
export type EnableTOTPInput = z.infer<typeof enableTOTPSchema>
export type VerifyTOTPInput = z.infer<typeof verifyTOTPSchema>
