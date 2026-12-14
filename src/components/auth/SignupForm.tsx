'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import { signUp } from '@/app/signup/actions'
import { PasswordInput } from './PasswordInput'

export function SignupForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<'GB' | 'MB' | 'HEAD'>('GB')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError("Passwords don't match")
      return
    }

    setLoading(true)
    try {
      const result = await signUp({ name, email, role, password, confirmPassword })
      if (result.success) {
        setSubmitted(true)
      } else {
        setError(result.error || 'Sign up failed')
      }
    } catch {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="skeuo-panel p-8 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-my_eb_theme-gold-500" aria-hidden="true" />
        <h1 className="mt-4 text-2xl font-bold text-white">Account created</h1>
        <p className="mx-auto mt-3 max-w-sm text-gray-300">
          Your account is now <span className="font-semibold text-my_eb_theme-gold-400">awaiting verification</span>.
          An Admin or Head of AIESEC in Bhopal (iGV) needs to approve it before you can sign in.
        </p>
        <Link
          href="/login"
          className="skeuo-btn skeuo-btn-primary mt-6 inline-block w-full py-3"
        >
          Back to Sign In
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="skeuo-panel p-8">
      <h1 className="mb-2 text-center text-3xl font-bold text-white">Create Account</h1>
      <p className="mb-1 text-center italic text-my_eb_theme-gold-400">That feeling of belongingness</p>
      <p className="mb-8 text-center text-gray-400">AIESEC in Bhopal · iGV</p>

      {error && (
        <div className="mb-4 rounded border border-red-700 bg-red-900/30 p-3 text-sm text-red-300">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-300">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="skeuo-input"
            placeholder="Your name"
            autoComplete="name"
            required
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-300">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="skeuo-input"
            placeholder="your@email.com"
            autoComplete="email"
            required
          />
        </div>

        <div>
          <label htmlFor="role" className="mb-1 block text-sm font-medium text-gray-300">
            Your Position
          </label>
          <select
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value as 'GB' | 'MB' | 'HEAD')}
            className="skeuo-input"
            required
          >
            <option value="GB">GB — Global Volunteer Member</option>
            <option value="MB">MB — Member</option>
            <option value="HEAD">HEAD</option>
          </select>
        </div>

        <div>
          <PasswordInput
            id="password"
            label="Password"
            value={password}
            onChange={setPassword}
            autoComplete="new-password"
          />
          <p className="mt-1 text-xs text-gray-500">
            At least 6 characters — letters plus numbers or special characters (@#$%)
          </p>
        </div>

        <PasswordInput
          id="confirmPassword"
          label="Confirm Password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          autoComplete="new-password"
        />

        <button
          type="submit"
          disabled={loading}
          className="skeuo-btn skeuo-btn-primary w-full py-3"
        >
          {loading ? 'Creating account...' : 'Sign Up'}
        </button>

        <p className="rounded-lg border border-my_eb_theme-teal-700/60 bg-my_eb_theme-navy-900/60 p-3 text-center text-xs text-gray-400">
          Your account will stay <span className="font-semibold text-my_eb_theme-gold-400">pending</span> until an
          Admin or Head verifies it. You will only be able to sign in after approval.
        </p>

        <p className="text-center text-sm text-gray-400">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-my_eb_theme-gold-400 hover:text-my_eb_theme-gold-300 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </form>
  )
}
