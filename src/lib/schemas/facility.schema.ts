import { z } from "zod"

export const pocSchema = z.object({
  name: z.string().optional(),
  mobileNumber: z
    .string()
    .optional()
    .refine(
      (val) => !val || /^\d{10}$/.test(val),
      "Mobile number must be 10 digits"
    ),
  email: z
    .string()
    .optional()
    .refine(
      (val) => !val || z.string().email().safeParse(val).success,
      "Invalid email"
    ),
})

export const facilitySchema = z
  .object({
    code: z.string().min(1, "Code is required"),
    name: z.string().min(1, "Name is required"),
    address: z.string().optional(),
    pincode: z
      .string()
      .optional()
      .refine(
        (val) => !val || /^\d{6}$/.test(val),
        "Pincode must be 6 digits"
      ),
    city: z.string().optional(),
    state: z.string().optional(),
    region: z.string().optional(),

    status: z.string().refine((val) => ["active", "inactive", "closed"].includes(val), {
      message: "Status must be one of: active, inactive, closed",
    }),

    primaryPOC: pocSchema.optional(),
    secondaryPOC: pocSchema.optional(),

    clientAdminPOCMobileNumber: z
      .string()
      .optional()
      .refine(
        (val) => !val || /^\d{10}$/.test(val),
        "Invalid mobile number"
      ),

    srOwnerMobileNumber: z
      .string()
      .optional()
      .refine(
        (val) => !val || /^\d{10}$/.test(val),
        "Invalid mobile number"
      ),

    location: z.object({
      latitude: z.number().optional(),
      longitude: z.number().optional(),
      googleMapLink: z.string().optional(),
    }),

    openingDate: z.string().optional(),
    lastRenovationDate: z.string().optional(),
    closureDate: z.string().optional(),

    areaDetails: z.object({
      builtUpArea: z.number().optional(),
      carpetArea: z.number().optional(),
    }),

    classification: z.object({
      franchiseBusinessModel: z.boolean().optional(),
      customFacilityType: z.string().optional(),
    }),
  })
  .refine(
    (data) =>
      !data.closureDate ||
      !data.openingDate ||
      new Date(data.closureDate) >= new Date(data.openingDate),
    {
      message: "Closure date must be greater than or equal to opening date",
      path: ["closureDate"],
    },
  )

export type FacilityFormSchema = z.infer<typeof facilitySchema>



export const documentSchema = z.object({
  name: z.string().min(1, "Document Name is required"),
  type: z.string().refine((val) => ["ownership", "fire-safety", "lease", "other"].includes(val), {
    message: "Status must be one of: ownership, fire-safety, lease, other",
  }),
  file: z
    .any()
    .refine((file) => file?.length > 0, "File is required")
    .refine(
      (file) =>
        file && ["application/pdf", "image/jpeg", "image/png"].includes(file[0]?.type),
      "Only PDF, JPG or PNG files are allowed"
    ),
})

export type DocumentFormType = z.infer<typeof documentSchema>