"use client"

import { useEffect, useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { RootState, AppDispatch } from "lib/redux/store"
import { createFacility, updateFacility, deleteFacility } from "lib/redux/slice/facilitySlice"
import { hasPermission } from "lib/permissions"
import { Button } from "components/ui/button"
import { Plus, AlertCircle } from "lucide-react"
import { FacilityTable } from "./facility-table"
import { FacilityForm } from "./facility-form"
import { FacilityView } from "./facility-view"
import { Modal, ModalHeader, ModalTitle } from "components/ui/modal"
import { FacilityFormSchema } from "lib/schemas/facility.schema"
import { Facility } from "lib/types"
import { useToast } from "../toast-wrapper"
import { DEFAULT_FACILITY_VALUES } from "../../constants/index"


export function FacilityList() {
  const dispatch = useDispatch<AppDispatch>()
  const { showToast } = useToast()

  const { facilities, loading, error } = useSelector((state: RootState) => state.facilities)

  const { user } = useSelector((state: RootState) => state.auth)
  const canCreate = hasPermission(user?.role || "admin", "canCreateFacility")
  const canEdit = hasPermission(user?.role || "admin", "canEditFacility")
  const canView = hasPermission(user?.role || "admin", "canViewFacility")
  const canDelete = hasPermission(user?.role || "admin", "canDeleteFacility")

  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [viewingId, setViewingId] = useState<string | null>(null)

  const editingFacility = editingId ? facilities.find((f: any) => f.id === editingId) : null
  const viewingFacility = viewingId ? facilities.find((f: any) => f.id === viewingId) : null

  const handleCreate = async (data: FacilityFormSchema) => {
    try {
      const result = await dispatch(createFacility(data as Partial<Facility>))
      if (result.meta.requestStatus === "fulfilled") {
        setShowCreateDialog(false)
        showToast('success', 'Saved successfully')
      }
    } catch (err) {
      console.error("Failed to create facility:", err)
      showToast('error', 'Failed to save facility')
    }
  }

  const handleUpdate = async (data: FacilityFormSchema) => {
    if (!editingId) return
    try {
      const result = await dispatch(
        updateFacility({ id: editingId, updates: data as Partial<Facility> })
      )
      if (result.meta.requestStatus === "fulfilled") {
        setEditingId(null)
        showToast('success', 'Updated successfully')
      }
    } catch (err) {
      showToast('error', 'Failed to save facility')
      console.error("Failed to update facility:", err)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this facility?")) return

    try {
      const result = await dispatch(deleteFacility(id))
      if (result.meta.requestStatus === "fulfilled") {
        showToast('success', 'Deleted successfully')
      }
    } catch (err) {
      showToast('error', 'Failed to delete facility')
      console.error("Failed to delete facility:", err)
    }
  }

  if (!canView) {
    return (
      <div className="p-8">
        <div className="flex items-start gap-4">
          <AlertCircle className="h-6 w-6 text-destructive flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-foreground">Access Denied</h3>
            <p className="text-muted-foreground text-sm mt-1">
              You don't have permission to view facilities.
            </p>
          </div>
        </div>
      </div>
    )
  }

  useEffect(() => {
    if (error) {
      showToast('error', error || '')
    }
  }, [error])

  return (
    <div className="shadow border-border p-2 md:p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
        </div>
        {canCreate && (
          <Button onClick={() => setShowCreateDialog(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            New Facility
          </Button>
        )}
      </div>

      {facilities.length === 0 ? (
        <div className="p-8 text-center text-muted-foreground border rounded-lg bg-muted/30">
          No facilities found. Create your first facility to get started.
        </div>
      ) : (
        <FacilityTable
          facilities={facilities}
          onView={setViewingId}
          onEdit={canEdit ? setEditingId : undefined}
          onDelete={canDelete ? handleDelete : undefined}
        />
      )}

      <Modal isOpen={showCreateDialog} onClose={() => setShowCreateDialog(false)}>
        <ModalHeader>
          <ModalTitle>Create New Facility</ModalTitle>
        </ModalHeader>
        <FacilityForm
          initialData={DEFAULT_FACILITY_VALUES}
          onSubmit={handleCreate}
          onCancel={() => setShowCreateDialog(false)}
        />
      </Modal>

      {editingId && editingFacility && (
        <Modal isOpen={true} onClose={() => setEditingId(null)}>
          <ModalHeader>
            <ModalTitle>Edit Facility: {editingFacility.name}</ModalTitle>
          </ModalHeader>
          <FacilityForm
            initialData={editingFacility}
            onSubmit={handleUpdate}
            onCancel={() => setEditingId(null)}
          />
        </Modal>
      )}

      {viewingId && viewingFacility && (
        <Modal
          isOpen={true}
          onClose={() => setViewingId(null)}
          className="max-w-4xl max-h-[80vh] overflow-y-auto scrollbar-hide"
        >
          <FacilityView facility={viewingFacility} onClose={() => setViewingId(null)} />
        </Modal>
      )}
    </div>
  )
}