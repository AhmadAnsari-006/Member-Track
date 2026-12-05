'use client'

import { useState } from 'react'
import { updateUser } from '@/app/admin/users/actions'

interface User {
  id: string
  email: string
  name: string
  role: string
  isActive: boolean
}

interface EditUserModalProps {
  user: User
  onClose: () => void
}

export function EditUserModal({ user, onClose }: EditUserModalProps) {
  const [name, setName] = useState(user.name)
  const [role, setRole] = useState(user.role)
  const [isActive, setIsActive] = useState(user.isActive)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await updateUser(user.id, { name, role, isActive })

      if (result.success) {
        onClose()
      } else {
        setError(result.error || 'Failed to update user')
      }
    } catch (err) {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-my_eb_theme-navy-800 rounded-lg border border-my_eb_theme-teal-700 p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-white mb-6">Edit User</h2>

        {error && (
          <div className="mb-4 p-3 bg-red-900/30 border border-red-700 rounded text-red-300 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
              Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 bg-my_eb_theme-navy-900 border border-my_eb_theme-teal-700 rounded focus:outline-none focus:ring-2 focus:ring-my_eb_theme-gold-500 text-white"
              required
            />
          </div>

          <div>
            <label htmlFor="role" className="block text-sm font-medium text-gray-300 mb-1">
              Role
            </label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-2 bg-my_eb_theme-navy-900 border border-my_eb_theme-teal-700 rounded focus:outline-none focus:ring-2 focus:ring-my_eb_theme-gold-500 text-white"
              required
            >
              <option value="GB">GB</option>
              <option value="MB">MB</option>
              <option value="HEAD">HEAD</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </div>

          <div className="flex items-center gap-3">
            <input
              id="isActive"
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="w-4 h-4 bg-my_eb_theme-navy-900 border border-my_eb_theme-teal-700 rounded focus:ring-my_eb_theme-gold-500"
            />
            <label htmlFor="isActive" className="text-sm font-medium text-gray-300">
              Active
            </label>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-2 bg-my_eb_theme-gold-500 text-my_eb_theme-navy-900 font-semibold rounded hover:bg-my_eb_theme-gold-400 transition-colors disabled:opacity-50"
            >
              {loading ? 'Updating...' : 'Update'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
