import { FacilityFormSchema } from "lib/schemas/facility.schema";
export const DEFAULT_FACILITY_VALUES: FacilityFormSchema = {
  code: "",
  name: "",
  address: "",
  pincode: "",
  city: "",
  state: "",
  region: "",
  status: "active",
  primaryPOC: {
    name: "",
    mobileNumber: "",
    email: "",
  },
  secondaryPOC: {
    name: "",
    mobileNumber: "",
    email: "",
  },
  clientAdminPOCMobileNumber: "",
  srOwnerMobileNumber: "",
  location: {
    latitude: 0,
    longitude: 0,
    googleMapLink: "",
  },
  openingDate: "",
  lastRenovationDate: "",
  closureDate: "",
  areaDetails: {
    builtUpArea: 0,
    carpetArea: 0,
  },
  classification: {
    franchiseBusinessModel: false,
    customFacilityType: "",
  },
}