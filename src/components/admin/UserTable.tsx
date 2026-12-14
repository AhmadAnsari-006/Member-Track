'use client'

import { Role } from '@prisma/client'

interface User {
  id: string
  email: string
  name: string
  role: string
  status: string
  isActive: boolean
  forcePasswordChange: boolean
  totpEnabled: boolean
  createdAt: string
}

interface UserTableProps {
  users: User[]
  onEdit: (user: User) => void
  onResetPassword: (user: User) => void
  onToggleActive: (user: User) => void
}

export function UserTable({ users, onEdit, onResetPassword, onToggleActive }: UserTableProps) {
  return (
    <div className="skeuo-panel overflow-hidden">
      <table className="w-full">
        <thead className="bg-my_eb_theme-navy-900">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Email</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Role</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Verification</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">2FA</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-my_eb_theme-teal-700">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-my_eb_theme-navy-700/50">
              <td className="px-6 py-4 whitespace-nowrap text-white">{user.name}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-300">{user.email}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 text-xs font-medium rounded ${
                  user.role === Role.ADMIN ? 'bg-my_eb_theme-gold-500/20 text-my_eb_theme-gold-500' :
                  user.role === Role.HEAD ? 'bg-my_eb_theme-violet-700/20 text-my_eb_theme-violet-500' :
                  user.role === Role.MB ? 'bg-my_eb_theme-teal-700/20 text-my_eb_theme-teal-400' :
                  'bg-gray-700/20 text-gray-400'
                }`}>
                  {user.role}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 text-xs font-medium rounded ${
                  user.status === 'APPROVED' ? 'bg-green-900/30 text-green-400' :
                  user.status === 'PENDING' ? 'bg-my_eb_theme-gold-500/20 text-my_eb_theme-gold-500' :
                  'bg-red-900/30 text-red-400'
                }`}>
                  {user.status === 'APPROVED' ? 'Verified' : user.status === 'PENDING' ? 'Pending' : 'Rejected'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 text-xs font-medium rounded ${
                  user.isActive ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'
                }`}>
                  {user.isActive ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 text-xs font-medium rounded ${
                  user.totpEnabled ? 'bg-my_eb_theme-gold-500/20 text-my_eb_theme-gold-500' : 'bg-gray-700/20 text-gray-400'
                }`}>
                  {user.totpEnabled ? 'Enabled' : 'Disabled'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                <button
                  onClick={() => onEdit(user)}
                  className="text-my_eb_theme-gold-500 hover:text-my_eb_theme-gold-400 mr-4"
                >
                  Edit
                </button>
                <button
                  onClick={() => onResetPassword(user)}
                  className="text-gray-400 hover:text-white mr-4"
                >
                  Reset Password
                </button>
                <button
                  onClick={() => onToggleActive(user)}
                  className={user.isActive ? 'text-red-400 hover:text-red-300' : 'text-green-400 hover:text-green-300'}
                >
                  {user.isActive ? 'Deactivate' : 'Activate'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
