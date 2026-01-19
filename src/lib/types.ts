
export type UserRole = "admin" | "ops" | "viewer"

export interface User {
  id: string
  name: string
  role: UserRole
  email: string
}

export interface DummyUser {
  id: string
  name: string
  email: string
  password: string
  role: UserRole
}

export interface FacilityLocation {
  latitude: number
  longitude: number
  googleMapLink?: string
}

export interface FacilityPointOfContact {
  name?: string
  mobileNumber?: string
  email?: string
}

export interface FacilityAreaDetails {
  builtUpArea?: number // Sq.Ft
  carpetArea?: number // Sq.Ft
}

export interface FacilityClassification {
  customFacilityType?: string
  franchiseBusinessModel?: boolean
}



export interface FacilityDocument {
  id: string
  facilityId: string
  name: string
  type: DocumentType
  fileName: string
  fileUrl: string
  uploadedBy: string
  uploadedOn: string
}

export interface Facility {
  id: string
  code: string
  name: string
  address?: string
  pincode?: string
  city?: string
  state?: string
  region?: string
  primaryPOC: FacilityPointOfContact
  secondaryPOC: FacilityPointOfContact
  clientAdminPOCMobileNumber?: string
  srOwnerMobileNumber?: string
  location: FacilityLocation
  openingDate?: string
  lastRenovationDate?: string
  closureDate?: string
  areaDetails: FacilityAreaDetails
  classification: FacilityClassification
  status: "active" | "inactive" | "closed"
  createdAt: string
  updatedAt: string
  documents: any

}


export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}




