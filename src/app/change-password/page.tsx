'use client'

import { useRouter } from 'next/navigation'
import { ChangePasswordForm } from '@/components/auth/ChangePasswordForm'

export default function ChangePasswordPage() {
  const router = useRouter()

  const handleSuccess = () => {
    router.push('/home')
  }

  return (
    <div className="min-h-screen bg-cosmic-gradient flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-2 text-white">Change Password</h1>
        <p className="text-center text-gray-400 mb-8">You must change your password to continue</p>

        <ChangePasswordForm onSuccess={handleSuccess} />
      </div>
    </div>
  )
}
