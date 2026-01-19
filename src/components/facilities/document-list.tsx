"use client"

import { useState } from "react"
import { Button } from "components/ui/button"
import { Upload, Download, Trash2, FileIcon } from "lucide-react"
import { hasPermission } from "lib/permissions"
import { DocumentUploader } from "./document-uploader"
import { Modal } from "../ui/modal"
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "lib/redux/store"
import { formatDate } from "lib/utils"
import { addFacilityDocument, deleteFacilityDocument } from "lib/redux/slice/facilitySlice"


export interface FacilityDocument {
  id: string
  facilityId: string
  name: string
  type: "ownership" | "fire-safety" | "lease" | "other"
  fileName: string
  fileUrl: string
  uploadedBy: string
  uploadedOn: string
}

interface DocumentListProps {
  facilityId: string
}


export function DocumentList({ facilityId }: DocumentListProps) {
  const { user } = useSelector((state: RootState) => state.auth)
  const dispatch = useDispatch<AppDispatch>()
  const [showUploadDialog, setShowUploadDialog] = useState(false)

  const { facilities } = useSelector((state: RootState) => state.facilities)

  const documents: FacilityDocument[] = facilities.find(f => f.id === facilityId)?.documents || []
  const canUpload = hasPermission(user?.role || 'admin', "canUploadDocument")
  const canDelete = hasPermission(user?.role || 'admin', "canDeleteDocument")
  const canView = hasPermission(user?.role || 'admin', "canViewDocuments")

  if (!canView) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted-foreground">
          You don't have permission to view documents.
        </p>
      </div>
    )
  }


  const documentsByType = documents.reduce<Record<string, FacilityDocument[]>>(
    (acc, doc) => {
      if (!acc[doc.type]) acc[doc.type] = []
      acc[doc.type].push(doc)
      return acc
    },
    {}
  )

  const handleUpload = async (data: any) => {
    await new Promise((r) => setTimeout(r, 500))

    const file: File = data.file

    const newDoc: any = {
      id: Date.now().toString(),
      facilityId,
      name: data.name,
      type: data.type,
      fileName: file.name,
      fileUrl: URL.createObjectURL(file),
      uploadedBy: user?.name || "Unknown",
      uploadedOn: new Date().toISOString(),
    }

    dispatch(addFacilityDocument({ facilityId, document: newDoc }))
    setShowUploadDialog(false)
  }

  const handleDownload = (doc: FacilityDocument) => {
    const link = document.createElement("a")
    link.href = doc.fileUrl
    link.download = doc.fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this document?")) {
      dispatch(deleteFacilityDocument({ facilityId, documentId: id }))
    }
  }


  return (
    <div className="space-y-4">
      {canUpload && (
        <Button onClick={() => setShowUploadDialog(true)} className="gap-2">
          <Upload className="h-4 w-4" />
          Upload Document
        </Button>
      )}

      {documents.length === 0 ? (
        <div className="p-8 text-center">
          <p className="text-muted-foreground">No documents uploaded yet.</p>
        </div>
      ) : (
        Object.entries(documentsByType).map(([type, docs]) => (
          <div key={type} className="p-4">
            <h3 className="font-semibold mb-3 capitalize">
              {type === "fire-safety"
                ? "Fire Safety"
                : type === "ownership"
                  ? "Ownership"
                  : type === "lease"
                    ? "Lease"
                    : "Other"}{" "}
              Documents ({docs.length})
            </h3>

            <div className="space-y-2">
              {docs.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <FileIcon className="h-5 w-5 text-muted-foreground" />
                    <div className="min-w-0">
                      <p className="font-medium truncate">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Uploaded by {doc.uploadedBy} •{" "}
                        {formatDate(doc.uploadedOn)}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 ml-4">
                    <Button
                      variant="blank"
                      size="sm"
                      title="Download"
                      onClick={() => handleDownload(doc)}
                    >
                      <Download className="h-4 w-4" />
                    </Button>

                    {canDelete && (
                      <Button
                        variant="blank"
                        size="sm"
                        title="Delete"
                        onClick={() => handleDelete(doc.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}

      {/* Upload Modal */}
      <Modal
        isOpen={showUploadDialog}
        onClose={() => setShowUploadDialog(false)}
      >
        <DocumentUploader
          facilityId={facilityId}
          onUpload={handleUpload}
        />
      </Modal>
    </div>
  )
}
