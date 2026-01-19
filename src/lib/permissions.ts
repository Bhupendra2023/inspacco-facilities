
import type { UserRole } from "./types"

export const permissions: Record<
  UserRole,
  {
    canCreateFacility: boolean
    canEditFacility: boolean
    canDeleteFacility: boolean
    canViewFacility: boolean
    canUploadDocument: boolean
    canDeleteDocument: boolean
    canViewDocuments: boolean
  }
> = {
  admin: {
    canCreateFacility: true,
    canEditFacility: true,
    canDeleteFacility: true,
    canViewFacility: true,
    canUploadDocument: true,
    canDeleteDocument: true,
    canViewDocuments: true,
  },
  ops: {
    canCreateFacility: false,
    canEditFacility: false,
    canDeleteFacility: false,
    canViewFacility: true,
    canUploadDocument: true,
    canDeleteDocument: false,
    canViewDocuments: true,
  },
  viewer: {
    canCreateFacility: false,
    canEditFacility: false,
    canDeleteFacility: false,
    canViewFacility: true,
    canUploadDocument: false,
    canDeleteDocument: false,
    canViewDocuments: true,
  },
}

export function hasPermission(role: UserRole, permission: keyof (typeof permissions)[UserRole]): boolean {
  return permissions[role][permission] ?? false
}
