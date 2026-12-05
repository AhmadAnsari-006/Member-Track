import { getSession } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Sidebar } from '@/components/layout/Sidebar'

export default async function HomeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSession()

  if (!session) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-my_eb_theme-navy-900">
      <Header user={session} />
      <div className="flex">
        <Sidebar user={session} />
        <main className="flex-1 lg:ml-64 relative">
          {/* Faint wolf watermark */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
            <svg className="w-96 h-96 text-my_eb_theme-gold-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1 .39-.49 1.03-1.3 1.03-2.3 0-1.4-1.1-2.5-2.5-2.5-.6 0-1.15.2-1.6.5l-1.4-1.4c.45-.3 1-.5 1.6-.5 1.4 0 2.5 1.1 2.5 2.5 0 .6-.2 1.15-.5 1.6l1.4 1.4c-.3.45-.5 1-.5 1.6 0 1.4 1.1 2.5 2.5 2.5.6 0 1.15-.2 1.6-.5l1.4 1.4c-.45.3-1 .5-1.6.5-1.4 0-2.5-1.1-2.5-2.5 0-.6.2-1.15.5-1.6l-1.4-1.4c.3-.45.5-1 .5-1.6 0-1.4 1.1-2.5 2.5-2.5.6 0 1.15.2 1.6-.5l1.4 1.4c-.3.45-.5 1-.5 1.6z" />
            </svg>
          </div>
          <div className="relative z-10 p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
