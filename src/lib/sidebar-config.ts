import { Role } from '@prisma/client'
import { SidebarItem } from '@/types'

export const sidebarItems: SidebarItem[] = [
  { label: 'Time Zone', path: '/time-zone', icon: 'Clock', allowedRoles: [Role.ADMIN, Role.HEAD, Role.MB, Role.GB] },
  { label: 'Department', path: '/department', icon: 'Building2', allowedRoles: [Role.ADMIN, Role.HEAD, Role.MB, Role.GB] },
  { label: 'Stats', path: '/stats', icon: 'BarChart3', allowedRoles: [Role.ADMIN, Role.HEAD, Role.MB, Role.GB] },
  { label: 'Target', path: '/target', icon: 'Target', allowedRoles: [Role.ADMIN, Role.HEAD, Role.MB, Role.GB] },
  { label: 'Calendar', path: '/calendar', icon: 'Calendar', allowedRoles: [Role.ADMIN, Role.HEAD, Role.MB, Role.GB] },
  { label: 'Resource', path: '/resource', icon: 'Package', allowedRoles: [Role.ADMIN, Role.HEAD, Role.MB, Role.GB] },
  { label: 'History', path: '/history', icon: 'History', allowedRoles: [Role.ADMIN, Role.HEAD, Role.MB, Role.GB] },
]

export function getSidebarItemsForRole(role: Role): SidebarItem[] {
  return sidebarItems.filter(item => item.allowedRoles.includes(role))
}
