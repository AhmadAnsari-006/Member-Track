import { Role } from '@prisma/client'
import { SidebarItem } from '@/types'

const ALL_ROLES: Role[] = [Role.ADMIN, Role.HEAD, Role.MB, Role.GB]

export const sidebarItems: SidebarItem[] = [
  { label: 'Home', path: '/home', icon: 'Home', allowedRoles: ALL_ROLES },
  { label: 'Time Zone', path: '/time-zone', icon: 'Clock', allowedRoles: ALL_ROLES },
  { label: 'Department', path: '/department', icon: 'Building2', allowedRoles: ALL_ROLES },
  { label: 'Stats', path: '/stats', icon: 'BarChart3', allowedRoles: ALL_ROLES },
  { label: 'Target', path: '/target', icon: 'Target', allowedRoles: ALL_ROLES },
  { label: 'Calendar', path: '/calendar', icon: 'Calendar', allowedRoles: ALL_ROLES },
  { label: 'Resource', path: '/resource', icon: 'Package', allowedRoles: ALL_ROLES },
  { label: 'History', path: '/history', icon: 'History', allowedRoles: ALL_ROLES },
  { label: 'Settings', path: '/setting', icon: 'Settings', allowedRoles: ALL_ROLES },
]

export function getSidebarItemsForRole(role: Role): SidebarItem[] {
  return sidebarItems.filter(item => item.allowedRoles.includes(role))
}
