'use client'

import { useRouter } from 'next/navigation'
import { LoginForm } from '@/components/auth/LoginForm'
import { AiesecLogo } from '@/components/AiesecLogo'

export default function LoginPage() {
  const router = useRouter()

  const handleLoginSuccess = () => {
    router.push('/home')
  }

  const handleForcePasswordChange = () => {
    router.push('/change-password')
  }

  return (
    <div className="app-bg relative flex min-h-screen items-center justify-center overflow-hidden p-4">
      {/* Subtle star/constellation accents */}
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute top-20 left-20 w-1 h-1 bg-my_eb_theme-gold-500 rounded-full" />
        <div className="absolute top-40 right-32 w-1 h-1 bg-my_eb_theme-gold-500 rounded-full" />
        <div className="absolute bottom-32 left-40 w-1 h-1 bg-my_eb_theme-gold-500 rounded-full" />
        <div className="absolute top-1/3 right-1/4 w-0.5 h-8 bg-gradient-to-b from-transparent via-my_eb_theme-gold-500 to-transparent rotate-45" />
        <div className="absolute bottom-1/4 left-1/3 w-0.5 h-12 bg-gradient-to-b from-transparent via-my_eb_theme-gold-500 to-transparent -rotate-12" />
      </div>

      {/*
        NOTE: No Chronicles logo / home button on this page, by design.
        The permanent header home button lives in the (app) layout and
        appears on every route after sign-in. Only the unedited AIESEC
        logo (on its light plate) is shown here.
      */}
      <div className="relative z-10 w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <AiesecLogo className="w-72 max-w-full" />
        </div>

        <LoginForm
          onSuccess={handleLoginSuccess}
          onForcePasswordChange={handleForcePasswordChange}
        />
      </div>
    </div>
  )
}
