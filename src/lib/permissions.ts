import { Role, Permission } from '@/types'

export const permissions = {
  stats: { ADMIN: 'edit' as Permission, HEAD: 'view' as Permission, MB: 'view' as Permission, GB: 'view' as Permission },
  target: { ADMIN: 'edit' as Permission, HEAD: 'edit' as Permission, MB: 'view' as Permission, GB: 'view' as Permission },
  resource: { ADMIN: 'edit' as Permission, HEAD: 'edit' as Permission, MB: 'edit' as Permission, GB: 'view' as Permission },
  history: { ADMIN: 'view' as Permission, HEAD: 'view' as Permission, MB: 'view' as Permission, GB: 'view' as Permission },
  'time-zone': { ADMIN: 'edit' as Permission, HEAD: 'edit' as Permission, MB: 'view' as Permission, GB: 'view' as Permission },
  department: { ADMIN: 'edit' as Permission, HEAD: 'edit' as Permission, MB: 'view' as Permission, GB: 'view' as Permission },
  calendar: { ADMIN: 'edit' as Permission, HEAD: 'edit' as Permission, MB: 'view' as Permission, GB: 'view' as Permission },
  admin: { ADMIN: 'edit' as Permission, HEAD: 'view' as Permission, MB: 'view' as Permission, GB: 'view' as Permission },
}

export function hasPermission(section: string, role: Role, requiredPermission: Permission): boolean {
  const sectionPerms = (permissions as Record<string, Partial<Record<Role, Permission>>>)[section]

  if (!sectionPerms) {
    return false
  }

  const userPermission = sectionPerms[role]

  if (requiredPermission === 'edit') {
    return userPermission === 'edit'
  }

  // For view, both view and edit permissions work
  return userPermission === 'view' || userPermission === 'edit'
}

export function canViewSection(section: string, role: Role): boolean {
  return hasPermission(section, role, 'view')
}

export function canEditSection(section: string, role: Role): boolean {
  return hasPermission(section, role, 'edit')
}
