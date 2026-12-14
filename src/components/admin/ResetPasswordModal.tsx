'use client'

import { useState } from 'react'
import { resetUserPassword } from '@/app/(app)/admin/users/actions'
import { PasswordInput } from '@/components/auth/PasswordInput'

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
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="skeuo-panel p-6 w-full max-w-md max-h-[90vh] overflow-y-auto my-auto">
        <h2 className="text-2xl font-bold text-white mb-2">Reset Password</h2>
        <p className="text-gray-400 mb-6">For: {user.name} ({user.email})</p>

        {error && (
          <div className="mb-4 p-3 bg-red-900/30 border border-red-700 rounded text-red-300 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <PasswordInput
              id="password"
              label="New Password"
              value={newPassword}
              onChange={setPassword}
              autoComplete="new-password"
            />
            <p className="text-xs text-gray-500 mt-1">At least 6 characters — letters plus numbers or special characters (@#$%). User will be forced to change on next login.</p>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="skeuo-btn skeuo-btn-quiet flex-1 py-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="skeuo-btn skeuo-btn-gold flex-1 py-2"
            >
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
