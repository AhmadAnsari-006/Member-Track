'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { LoginForm } from '@/components/auth/LoginForm'

export default function LoginPage() {
  const router = useRouter()

  const handleLoginSuccess = () => {
    router.push('/home')
  }

  const handleForcePasswordChange = () => {
    router.push('/change-password')
  }

  return (
    <div className="min-h-screen bg-cosmic-gradient flex items-center justify-center p-4 relative overflow-hidden">
      {/* Subtle star/constellation accents */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-1 h-1 bg-my_eb_theme-gold-500 rounded-full" />
        <div className="absolute top-40 right-32 w-1 h-1 bg-my_eb_theme-gold-500 rounded-full" />
        <div className="absolute bottom-32 left-40 w-1 h-1 bg-my_eb_theme-gold-500 rounded-full" />
        <div className="absolute top-1/3 right-1/4 w-0.5 h-8 bg-gradient-to-b from-transparent via-my_eb_theme-gold-500 to-transparent rotate-45" />
        <div className="absolute bottom-1/4 left-1/3 w-0.5 h-12 bg-gradient-to-b from-transparent via-my_eb_theme-gold-500 to-transparent -rotate-12" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Wolf-head badge "Rise and Conquer" */}
        <div className="text-center mb-8">
          <div className="inline-block p-4 bg-my_eb_theme-navy-800 rounded-full border-2 border-my_eb_theme-gold-500 mb-4">
            <svg className="w-16 h-16 text-my_eb_theme-gold-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1 .39-.49 1.03-1.3 1.03-2.3 0-1.4-1.1-2.5-2.5-2.5-.6 0-1.15.2-1.6.5l-1.4-1.4c.45-.3 1-.5 1.6-.5 1.4 0 2.5 1.1 2.5 2.5 0 .6-.2 1.15-.5 1.6l1.4 1.4c-.3.45-.5 1-.5 1.6 0 1.4 1.1 2.5 2.5 2.5.6 0 1.15-.2 1.6-.5l1.4 1.4c-.45.3-1 .5-1.6.5-1.4 0-2.5-1.1-2.5-2.5 0-.6.2-1.15.5-1.6l-1.4-1.4c.3-.45.5-1 .5-1.6z" />
            </svg>
          </div>
          <h2 className="text-my_eb_theme-gold-500 text-lg font-semibold tracking-wider">Rise and Conquer</h2>
        </div>

        <LoginForm
          onSuccess={handleLoginSuccess}
          onForcePasswordChange={handleForcePasswordChange}
        />
      </div>
    </div>
  )
}
