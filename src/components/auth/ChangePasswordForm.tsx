'use client'

import { useState } from 'react'
import { changePassword } from '@/app/change-password/actions'

interface ChangePasswordFormProps {
  onSuccess: () => void
}

export function ChangePasswordForm({ onSuccess }: ChangePasswordFormProps) {
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await changePassword({
        currentPassword,
        newPassword,
        confirmPassword,
      })

      if (result.success) {
        onSuccess()
      } else {
        setError(result.error || 'Password change failed')
      }
    } catch (err) {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-my_eb_theme-navy-800/80 backdrop-blur-sm p-8 rounded-lg border border-my_eb_theme-teal-700 shadow-2xl">
      {error && (
        <div className="mb-4 p-3 bg-red-900/30 border border-red-700 rounded text-red-300 text-sm">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-300 mb-1">
            Current Password
          </label>
          <input
            id="currentPassword"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full px-4 py-2 bg-my_eb_theme-navy-900 border border-my_eb_theme-teal-700 rounded focus:outline-none focus:ring-2 focus:ring-my_eb_theme-gold-500 text-white placeholder-gray-500"
            placeholder="••••••••"
            required
          />
        </div>

        <div>
          <label htmlFor="newPassword" className="block text-sm font-medium text-gray-300 mb-1">
            New Password
          </label>
          <input
            id="newPassword"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full px-4 py-2 bg-my_eb_theme-navy-900 border border-my_eb_theme-teal-700 rounded focus:outline-none focus:ring-2 focus:ring-my_eb_theme-gold-500 text-white placeholder-gray-500"
            placeholder="••••••••"
            required
          />
          <p className="text-xs text-gray-500 mt-1">Must be at least 12 characters</p>
        </div>

        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-1">
            Confirm New Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full px-4 py-2 bg-my_eb_theme-navy-900 border border-my_eb_theme-teal-700 rounded focus:outline-none focus:ring-2 focus:ring-my_eb_theme-gold-500 text-white placeholder-gray-500"
            placeholder="••••••••"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-gradient-to-r from-my_eb_theme-violet-700 to-my_eb_theme-purple-700 text-white font-semibold rounded hover:from-my_eb_theme-violet-600 hover:to-my_eb_theme-purple-600 focus:outline-none focus:ring-2 focus:ring-my_eb_theme-gold-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {loading ? 'Changing...' : 'Change Password'}
        </button>
      </div>
    </form>
  )
}
