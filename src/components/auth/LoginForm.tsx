'use client'

import { useState } from 'react'
import { login } from '@/app/login/actions'

interface LoginFormProps {
  onSuccess: () => void
  onForcePasswordChange: () => void
}

export function LoginForm({ onSuccess, onForcePasswordChange }: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [totpCode, setTotpCode] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [requiresTOTP, setRequiresTOTP] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await login({ email, password, totpCode })

      if (result.success) {
        if (result.forcePasswordChange) {
          onForcePasswordChange()
        } else {
          onSuccess()
        }
      } else {
        if (result.requiresTOTP) {
          setRequiresTOTP(true)
        }
        setError(result.error || 'Login failed')
      }
    } catch (err) {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-my_eb_theme-navy-800/80 backdrop-blur-sm p-8 rounded-lg border border-my_eb_theme-teal-700 shadow-2xl">
      <h1 className="text-3xl font-bold text-center mb-2 text-white">Chronicles: Infinity</h1>
      <p className="text-center text-gray-400 mb-8">AIESEC in Bhopal</p>

      {error && (
        <div className="mb-4 p-3 bg-red-900/30 border border-red-700 rounded text-red-300 text-sm">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 bg-my_eb_theme-navy-900 border border-my_eb_theme-teal-700 rounded focus:outline-none focus:ring-2 focus:ring-my_eb_theme-gold-500 text-white placeholder-gray-500"
            placeholder="your@email.com"
            required
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 bg-my_eb_theme-navy-900 border border-my_eb_theme-teal-700 rounded focus:outline-none focus:ring-2 focus:ring-my_eb_theme-gold-500 text-white placeholder-gray-500"
            placeholder="••••••••"
            required
          />
        </div>

        {requiresTOTP && (
          <div>
            <label htmlFor="totp" className="block text-sm font-medium text-gray-300 mb-1">
              2FA Code
            </label>
            <input
              id="totp"
              type="text"
              value={totpCode}
              onChange={(e) => setTotpCode(e.target.value)}
              className="w-full px-4 py-2 bg-my_eb_theme-navy-900 border border-my_eb_theme-teal-700 rounded focus:outline-none focus:ring-2 focus:ring-my_eb_theme-gold-500 text-white placeholder-gray-500"
              placeholder="123456"
              maxLength={6}
            />
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-gradient-to-r from-my_eb_theme-violet-700 to-my_eb_theme-purple-700 text-white font-semibold rounded hover:from-my_eb_theme-violet-600 hover:to-my_eb_theme-purple-600 focus:outline-none focus:ring-2 focus:ring-my_eb_theme-gold-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </div>
    </form>
  )
}
