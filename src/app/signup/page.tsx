'use client'

import { SignupForm } from '@/components/auth/SignupForm'
import { AiesecLogo } from '@/components/AiesecLogo'

export default function SignupPage() {
  return (
    <div className="app-bg relative flex min-h-screen items-center justify-center overflow-hidden p-4">
      {/* Subtle star/constellation accents (same as login) */}
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute top-20 left-20 w-1 h-1 bg-my_eb_theme-gold-500 rounded-full" />
        <div className="absolute top-40 right-32 w-1 h-1 bg-my_eb_theme-gold-500 rounded-full" />
        <div className="absolute bottom-32 left-40 w-1 h-1 bg-my_eb_theme-gold-500 rounded-full" />
        <div className="absolute top-1/3 right-1/4 w-0.5 h-8 bg-gradient-to-b from-transparent via-my_eb_theme-gold-500 to-transparent rotate-45" />
        <div className="absolute bottom-1/4 left-1/3 w-0.5 h-12 bg-gradient-to-b from-transparent via-my_eb_theme-gold-500 to-transparent -rotate-12" />
      </div>

      {/* Pre-home auth screen: AIESEC plate only, no Chronicles home button */}
      <div className="relative z-10 w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <AiesecLogo className="w-72 max-w-full" />
        </div>
        <SignupForm />
      </div>
    </div>
  )
}
