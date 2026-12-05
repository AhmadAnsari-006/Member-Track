import { prisma } from './prisma'
import { AuditAction } from '@prisma/client'

export async function logAudit({
  userId,
  actorId,
  action,
  details,
  ipAddress,
}: {
  userId: string
  actorId?: string
  action: AuditAction
  details?: string
  ipAddress?: string
}) {
  await prisma.auditLog.create({
    data: {
      userId,
      actorId,
      action,
      details,
      ipAddress,
    },
  })
}

export async function logPermissionDenied({
  userId,
  actorId,
  details,
  ipAddress,
}: {
  userId: string
  actorId?: string
  details?: string
  ipAddress?: string
}) {
  await logAudit({
    userId,
    actorId,
    action: AuditAction.PERMISSION_DENIED,
    details,
    ipAddress,
  })
}
