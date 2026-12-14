'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { UserTable } from '@/components/admin/UserTable'
import { CreateUserModal } from '@/components/admin/CreateUserModal'
import { EditUserModal } from '@/components/admin/EditUserModal'
import { ResetPasswordModal } from '@/components/admin/ResetPasswordModal'

interface User {
  id: string
  email: string
  name: string
  role: string
  status: string
  isActive: boolean
  forcePasswordChange: boolean
  totpEnabled: boolean
  createdAt: string
}

export default function AdminUsersPage() {
  const router = useRouter()
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showResetModal, setShowResetModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/admin/users')
      if (response.ok) {
        const data = await response.json()
        setUsers(data)
      }
    } catch (error) {
      console.error('Failed to fetch users:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleCreateUser = () => {
    setShowCreateModal(true)
  }

  const handleEditUser = (user: User) => {
    setSelectedUser(user)
    setShowEditModal(true)
  }

  const handleResetPassword = (user: User) => {
    setSelectedUser(user)
    setShowResetModal(true)
  }

  const handleToggleActive = async (user: User) => {
    try {
      const response = await fetch(`/api/admin/users/${user.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !user.isActive }),
      })

      if (response.ok) {
        fetchUsers()
      } else {
        const error = await response.json()
        alert(error.error || 'Failed to update user')
      }
    } catch (error) {
      console.error('Failed to toggle user:', error)
    }
  }

  const handleModalClose = () => {
    setShowCreateModal(false)
    setShowEditModal(false)
    setShowResetModal(false)
    setSelectedUser(null)
    fetchUsers()
    // Re-render server components (incl. the header in (app)/layout) so a
    // renamed signed-in user sees the new name in the header immediately.
    router.refresh()
  }

  if (loading) {
    return <div className="text-white">Loading...</div>
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">User Management</h1>
        <button
          onClick={handleCreateUser}
          className="skeuo-btn skeuo-btn-gold px-4 py-2"
        >
          Create User
        </button>
      </div>

      <UserTable
        users={users}
        onEdit={handleEditUser}
        onResetPassword={handleResetPassword}
        onToggleActive={handleToggleActive}
      />

      {showCreateModal && (
        <CreateUserModal onClose={handleModalClose} />
      )}

      {showEditModal && selectedUser && (
        <EditUserModal user={selectedUser} onClose={handleModalClose} />
      )}

      {showResetModal && selectedUser && (
        <ResetPasswordModal user={selectedUser} onClose={handleModalClose} />
      )}
    </div>
  )
}
