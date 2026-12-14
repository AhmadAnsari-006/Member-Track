'use client'

import { useCallback, useEffect, useState } from 'react'
import { listPendingUsers, setPendingUserStatus } from './actions'

interface PendingUser {
  id: string
  name: string
  email: string
  role: string
  status: string
  createdAt: Date | string
}

export default function VerifyUsersPage() {
  const [users, setUsers] = useState<PendingUser[]>([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [error, setError] = useState('')

  const fetchUsers = useCallback(async () => {
    try {
      setUsers(await listPendingUsers())
    } catch {
      setError('You do not have permission to verify accounts.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchUsers()
  }, [fetchUsers])

  const review = async (userId: string, status: 'APPROVED' | 'REJECTED') => {
    setBusyId(userId)
    setError('')
    try {
      const result = await setPendingUserStatus(userId, status)
      if (result.success) {
        setUsers((prev) => prev.filter((u) => u.id !== userId))
      } else {
        setError(result.error || 'Could not update this account.')
      }
    } catch {
      setError('An unexpected error occurred.')
    } finally {
      setBusyId(null)
    }
  }

  if (loading) {
    return <div className="text-white">Loading pending accounts...</div>
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Verify Users</h1>
        <p className="mt-2 text-gray-300">
          New accounts stay pending after sign-up. Approve an account to let the
          person sign in, or reject it to block access.
        </p>
      </div>

      {error && (
        <div className="rounded border border-red-700 bg-red-900/30 p-3 text-sm text-red-300">{error}</div>
      )}

      {users.length === 0 ? (
        <section className="skeuo-panel p-8 text-center">
          <p className="text-lg font-medium text-white">No pending accounts</p>
          <p className="mt-2 text-gray-400">There are no sign-ups waiting for verification right now.</p>
        </section>
      ) : (
        <section className="skeuo-panel overflow-hidden">
          <table className="w-full">
            <thead className="bg-my_eb_theme-navy-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-300">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-300">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-300">Position</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-300">Requested</th>
                <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-300">Verify</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-my_eb_theme-teal-700">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-my_eb_theme-navy-700/50">
                  <td className="whitespace-nowrap px-6 py-4 text-white">{user.name}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-gray-300">{user.email}</td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className="rounded bg-my_eb_theme-gold-500/20 px-2 py-1 text-xs font-medium text-my_eb_theme-gold-500">
                      {user.role}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-gray-400">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right">
                    <button
                      type="button"
                      disabled={busyId === user.id}
                      onClick={() => review(user.id, 'APPROVED')}
                      className="skeuo-btn skeuo-btn-gold mr-3 px-4 py-2 text-sm"
                    >
                      {busyId === user.id ? '...' : 'Approve'}
                    </button>
                    <button
                      type="button"
                      disabled={busyId === user.id}
                      onClick={() => review(user.id, 'REJECTED')}
                      className="skeuo-btn skeuo-btn-quiet px-4 py-2 text-sm"
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  )
}
