'use client'

import { useState } from 'react'
import { resetUserPassword } from '@/app/admin/users/actions'

interface User {
  id: string
  email: string
  name: string
}

interface ResetPasswordModalProps {
  user: User
  onClose: () => void
}

export function ResetPasswordModal({ user, onClose }: ResetPasswordModalProps) {
  const [newPassword, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await resetUserPassword(user.id, { newPassword })

      if (result.success) {
        alert('Password reset successfully. User will need to change it on next login.')
        onClose()
      } else {
        setError(result.error || 'Failed to reset password')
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
        <h2 className="text-2xl font-bold text-white mb-2">Reset Password</h2>
        <p className="text-gray-400 mb-6">For: {user.name} ({user.email})</p>

        {error && (
          <div className="mb-4 p-3 bg-red-900/30 border border-red-700 rounded text-red-300 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">
              New Password
            </label>
            <input
              id="password"
              type="password"
              value={newPassword}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 bg-my_eb_theme-navy-900 border border-my_eb_theme-teal-700 rounded focus:outline-none focus:ring-2 focus:ring-my_eb_theme-gold-500 text-white"
              required
            />
            <p className="text-xs text-gray-500 mt-1">Must be at least 12 characters. User will be forced to change on next login.</p>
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
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
