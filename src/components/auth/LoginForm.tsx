'use client'

import { useState } from 'react'
import Link from 'next/link'
import { login } from '@/app/login/actions'
import { PasswordInput } from './PasswordInput'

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
    <form onSubmit={handleSubmit} className="skeuo-panel p-8">
      <h1 className="text-3xl font-bold text-center mb-2 text-white">Chronicles: Infinity</h1>
      <p className="text-center text-my_eb_theme-gold-400 italic mb-1">That feeling of belongingness</p>
      <p className="text-center text-gray-400 mb-8">AIESEC in Bhopal · iGV</p>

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
            className="skeuo-input"
            placeholder="your@email.com"
            required
          />
        </div>

        <PasswordInput
          id="password"
          label="Password"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
        />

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
              className="skeuo-input"
              placeholder="123456"
              maxLength={6}
            />
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="skeuo-btn skeuo-btn-primary w-full py-3"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>

        <p className="text-center text-sm text-gray-400">
          Don’t have an account?{' '}
          <Link href="/signup" className="font-semibold text-my_eb_theme-gold-400 hover:text-my_eb_theme-gold-300 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </form>
  )
}
