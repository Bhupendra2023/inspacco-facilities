'use client'

import React, { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "components/ui/button"
import { Input } from "components/ui/input"
import { Upload } from "lucide-react"
import { Select } from "../ui/select"
import { documentSchema, DocumentFormType } from "lib/schemas/facility.schema"

interface DocumentUploaderProps {
  facilityId: string
  uploadedBy?: string
  onUpload: (data: any) => Promise<void>
}

export function DocumentUploader({ facilityId, uploadedBy, onUpload }: DocumentUploaderProps) {
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<DocumentFormType>({
    resolver: zodResolver(documentSchema),
    defaultValues: {
      name: "",
      type: "other",
      file: null,
    },
  })

  const selectedFile = watch("file")

  const onSubmit = async (data: DocumentFormType) => {
    try {
      setLoading(true)

      await onUpload({
        facilityId,
        name: data.name,
        type: data.type,
        file: data.file[0],
        uploadedBy: uploadedBy || "Unknown",
        uploadedOn: new Date().toISOString(),
      })

      reset()
    } catch (err) {
      console.error(err)
      alert(err instanceof Error ? err.message : "Failed to upload document")
    } finally {
      setLoading(false)
    }
  }

  console.log(errors?.file?.message)

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4">
      <div>
        <label className="text-sm font-medium text-foreground">Document Name</label>
        <Input
          {...register("name")}
          placeholder="e.g., Fire Safety Certificate 2024"
          disabled={loading}
        />
        {errors.name && <p className="text-destructive text-sm">{errors.name.message}</p>}
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Document Type</label>
        <Select
          options={[
            { value: "ownership", label: "Ownership Documents" },
            { value: "fire-safety", label: "Fire Safety Certificate" },
            { value: "lease", label: "Lease Agreement" },
            { value: "other", label: "Other" },
          ]}
          value={watch("type")}
          onChange={(val: any) => setValue("type", val)}
        />
        {errors.type && <p className="text-destructive text-sm">{errors.type.message}</p>}
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Upload File (PDF / Image)</label>
        <input
          type="file"
          accept=".pdf, image/png, image/jpeg"
          {...register("file")}
          disabled={loading}
        />
        {errors?.file?.message && <p className="text-destructive text-sm">{String(errors.file.message)}</p>}
        {selectedFile && selectedFile.length > 0 && (
          <p className="text-sm mt-1">{selectedFile[0].name}</p>
        )}
      </div>

      <Button type="submit" disabled={loading} className="w-full gap-2">
        <Upload className="h-4 w-4" />
        {loading ? "Uploading..." : "Upload Document"}
      </Button>
    </form>
  )
}
