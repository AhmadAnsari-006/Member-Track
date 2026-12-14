'use client'

import { useRouter } from 'next/navigation'
import { ChangePasswordForm } from '@/components/auth/ChangePasswordForm'
import { AiesecLogo } from '@/components/AiesecLogo'
import { BRAND } from '@/lib/branding'

export default function ChangePasswordPage() {
  const router = useRouter()

  const handleSuccess = () => {
    router.push('/home')
  }

  return (
    <div className="app-bg flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Pre-home auth screen: AIESEC plate only, no Chronicles home button */}
        <div className="mb-6 flex justify-center">
          <AiesecLogo className="w-56 max-w-full" />
        </div>
        <h1 className="mb-2 text-center text-3xl font-bold text-white">Change Password</h1>
        <p className="mb-2 text-center text-gray-400">You must change your password to continue</p>
        <p className="mb-8 text-center text-sm italic text-my_eb_theme-gold-400">
          {BRAND.tagline} — {BRAND.org} · {BRAND.department}
        </p>

        <ChangePasswordForm onSuccess={handleSuccess} />
      </div>
    </div>
  )
}
