'use client'

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "components/ui/button"
import { Input } from "components/ui/input"
import { Textarea } from "components/ui/textarea"
import { Select } from "../ui/select"
import Tabs, { Tab } from "../ui/tabs"

import { facilitySchema, FacilityFormSchema } from "lib/schemas/facility.schema"



interface FacilityFormProps {
  initialData?: FacilityFormSchema
  onSubmit: any
  onCancel: () => void
}

export function FacilityForm({
  initialData,
  onSubmit,
  onCancel,
}: FacilityFormProps) {
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FacilityFormSchema>({
    resolver: zodResolver(facilitySchema),
    defaultValues: initialData,
  })

  const status = watch("status")

  const handleFormSubmit = async (data: FacilityFormSchema) => {
    try {
      console.log(data);
      setLoading(true)
      await onSubmit(data)

    } catch (err) {
    } finally {
      setLoading(false)
    }
  }
  console.log(errors);

  const tabs: Tab[] = [
    {
      label: "Basic",
      content: (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-normal text-[#828080] ">Facility Code *</label>
              <Input placeholder="FAC-001" {...register("code")} disabled={!!initialData?.code} />
              {errors.code && <p className="text-xs text-destructive">{errors.code.message}</p>}
            </div>

            <div>
              <label className="text-sm font-normal text-[#828080] ">Facility Name *</label>
              <Input placeholder="Apollo Hospital – Indore" {...register("name")} />
              {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
            </div>
          </div>

          <div>
            <label className="text-sm font-normal text-[#828080] ">Address</label>
            <Textarea placeholder="Complete facility address" {...register("address")} />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-normal text-[#828080] ">Pincode</label>
              <Input placeholder="452001" {...register("pincode")} />
              {errors.pincode && (
                <p className="text-xs text-destructive">{errors.pincode.message}</p>
              )}
            </div>

            <div>
              <label className="text-sm font-normal text-[#828080] ">City</label>
              <Input placeholder="Indore" {...register("city")} />
            </div>

            <div>
              <label className="text-sm font-normal text-[#828080] ">State</label>
              <Input placeholder="Madhya Pradesh" {...register("state")} />
            </div>
          </div>

          <div>
            <label className="text-sm font-normal text-[#828080] ">Region</label>
            <Input placeholder="Central India" {...register("region")} />
          </div>

          <div>
            <label className="text-sm font-normal text-[#828080] ">Status</label>
            <Select
              value={status}
              onChange={(val) => setValue("status", val)}
              options={[
                { value: "active", label: "Active" },
                { value: "inactive", label: "Inactive" },
                { value: "closed", label: "Closed" },
              ]}
            />
            {errors.status && (
              <p className="text-xs text-destructive">{errors.status.message}</p>
            )}
          </div>
        </div>
      ),
    },

    {
      label: "Contact",
      content: (
        <div className="flex flex-col gap-4">
          <div className="p-4 bg-muted/30 rounded-md shadow border-[1px] border-border">
            <h3 className="font-semibold mb-3">Primary POC</h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-normal text-[#828080] ">Name</label>
                <Input placeholder="John Doe" {...register("primaryPOC.name")} />
              </div>
              <div>
                <label className="text-sm font-normal text-[#828080] ">Mobile Number</label>
                <Input placeholder="9876543210" {...register("primaryPOC.mobileNumber")} />

                {errors.primaryPOC?.mobileNumber && (
                  <p className="text-xs text-destructive">
                    {errors.primaryPOC.mobileNumber.message}
                  </p>
                )}
              </div>
              <div>
                <label className="text-sm font-normal text-[#828080] ">Email</label>
                <Input placeholder="john@example.com" {...register("primaryPOC.email")} />
                {errors.primaryPOC?.email && (
                  <p className="text-xs text-destructive">
                    {errors.primaryPOC.email.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="p-4 bg-muted/30 rounded-md shadow border-[1px] border-border">
            <h3 className="font-semibold mb-3">Secondary POC</h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-normal text-[#828080] ">Name</label>
                <Input placeholder="Jane Doe" {...register("secondaryPOC.name")} />
              </div>
              <div>
                <label className="text-sm font-normal text-[#828080] ">Mobile Number</label>
                <Input placeholder="9876543210" {...register("secondaryPOC.mobileNumber")} />
              </div>
              <div>
                <label className="text-sm font-normal text-[#828080] ">Email</label>
                <Input placeholder="jane@example.com" {...register("secondaryPOC.email")} />
              </div>
            </div>
          </div>
          <div>
            <label className="text-sm font-normal text-[#828080] ">Client Admin Mobile Number</label>
            <Input {...register("clientAdminPOCMobileNumber")} placeholder="9876543210" />
            {errors.clientAdminPOCMobileNumber && (
              <p className="text-xs text-destructive">
                {errors.clientAdminPOCMobileNumber.message}
              </p>
            )}

          </div>
          <div>
            <label className="text-sm font-normal text-[#828080] ">Senior Owner Mobile Number</label>
            <Input {...register("srOwnerMobileNumber")} placeholder="9876543210" />
            {errors.srOwnerMobileNumber && (
              <p className="text-xs text-destructive">
                {errors.srOwnerMobileNumber.message}
              </p>
            )}
          </div>
        </div >
      ),
    },

    {
      label: "Location",
      content: (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-normal text-[#828080] ">Latitude</label>
              <Input
                type="text"
                placeholder="22.7196"
                {...register("location.latitude", { valueAsNumber: true })}
              />
            </div>

            <div>
              <label className="text-sm font-normal text-[#828080] ">Longitude</label>
              <Input
                type="text"
                placeholder="75.8577"
                {...register("location.longitude", { valueAsNumber: true })}
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-normal text-[#828080] ">Google Map Link</label>
            <Input
              placeholder="https://maps.google.com/..."
              {...register("location.googleMapLink")}
            />
            {errors.location?.googleMapLink && (
              <p className="text-xs text-destructive">
                {errors.location.googleMapLink.message}
              </p>
            )}
          </div>
        </div>
      ),
    },

    {
      label: "Details",
      content: (
        <div className="flex flex-col gap-4">
          <div className="grid  grid-cols-1 gap-4">
            <div>
              <label className="text-sm font-normal text-[#828080] ">Opening Date</label>
              <Input type="date" {...register("openingDate")} />
            </div>

            <div>
              <label className="text-sm font-normal text-[#828080] ">Last Renovation Date</label>
              <Input type="date" {...register("lastRenovationDate")} />
            </div>

            <div>
              <label className="text-sm font-normal text-[#828080] ">Closure Date</label>
              <Input type="date" {...register("closureDate")} />
            </div>
          </div>

          {errors.closureDate && (
            <p className="text-xs text-destructive">{errors.closureDate.message}</p>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-normal text-[#828080] ">Built-up Area (sq ft)</label>
              <Input
                type="number"
                {...register("areaDetails.builtUpArea", { valueAsNumber: true })}
              />
            </div>

            <div>
              <label className="text-sm font-normal text-[#828080] ">Carpet Area (sq ft)</label>
              <Input
                type="number"
                {...register("areaDetails.carpetArea", { valueAsNumber: true })}
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-normal text-[#828080] ">Facility Type</label>
            <Input
              placeholder="Hospital / Warehouse / Office"
              {...register("classification.customFacilityType")}
            />
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" {...register("classification.franchiseBusinessModel")} />
            <label className="text-sm font-normal text-[#828080] ">
              Franchise Business Model
            </label>
          </div>
        </div>
      ),
    },
  ]

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div className="h-[70vh] overflow-y-auto scrollbar-hide">

        <Tabs tabs={tabs} />
      </div>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : initialData?.code ? "Update Facility" : "Create Facility"}
        </Button>
      </div>
    </form>
  )
}
