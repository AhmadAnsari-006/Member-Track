import { Role, AccountStatus } from '@prisma/client'
export type { Role, AccountStatus }

export type Permission = 'view' | 'edit'

export interface SectionPermissions {
  ADMIN: Permission
  HEAD: Permission
  MB: Permission
  GB: Permission
}

export interface PermissionsConfig {
  [section: string]: SectionPermissions
}

export interface SessionUser {
  id: string
  email: string
  name: string
  role: Role
  status: AccountStatus
  forcePasswordChange: boolean
  totpEnabled: boolean
}

export interface SidebarItem {
  label: string
  path: string
  icon: string
  allowedRoles: Role[]
}
