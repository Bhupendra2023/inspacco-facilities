import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { Facility, FacilityDocument } from "lib/types"
import { RootState } from "../store"

interface FacilityState {
  facilities: Facility[]
  loading: boolean
  error: string | null
}

const initialState: FacilityState = {
  facilities: [
    {
      id: "1",
      code: "FAC001",
      name: "Downtown Warehouse",
      address: "123 Main St, Suite 100",
      pincode: "100001",
      city: "New York",
      state: "NY",
      region: "Northeast",
      primaryPOC: {
        name: "John Smith",
        mobileNumber: "9876543210",
        email: "john@example.com"
      },
      secondaryPOC: {
        name: "Sarah Johnson",
        mobileNumber: "9876543211"
      },
      clientAdminPOCMobileNumber: "9876543212",
      srOwnerMobileNumber: "9876543213",
      location: {
        latitude: 40.7128,
        longitude: -74.006
      },
      openingDate: "2020-01-15",
      lastRenovationDate: "2023-06-20",
      areaDetails: {
        builtUpArea: 50000,
        carpetArea: 45000
      },
      classification: {
        customFacilityType: "Warehouse",
        franchiseBusinessModel: false
      },
      status: "active",
      documents: [], // Initialize documents array
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  loading: false,
  error: null,
}

export const createFacility = createAsyncThunk<
  Facility,
  Partial<Facility>,
  { state: RootState; rejectValue: string }
>(
  "facilities/create",
  async (newFacility, { getState, rejectWithValue }) => {
    const state = getState()

    const isDuplicate = state.facilities.facilities.some(
      (facility) => facility.code.toLowerCase() === newFacility.code?.toLowerCase()
    )

    if (isDuplicate) {
      return rejectWithValue("Facility code must be unique")
    }

    const nextId = (Math.max(...state.facilities.facilities.map(f => Number(f.id)), 0) + 1)
      .toString()

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: nextId,
          code: newFacility.code!,
          name: newFacility.name,
          documents: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          ...newFacility,
        } as Facility)
      }, 500)
    })
  }
)

export const updateFacility = createAsyncThunk(
  "facilities/update",
  async ({ id, updates }: { id: string; updates: Partial<Facility> }, { getState }) => {
    const state = getState() as RootState
    const existing = state.facilities.facilities.find(f => f.id === id)

    if (!existing) throw new Error("Facility not found")

    return new Promise<Facility>((resolve) => {
      setTimeout(() => {
        resolve({
          ...existing,
          ...updates,
          updatedAt: new Date().toISOString()
        })
      }, 500)
    })
  }
)

export const deleteFacility = createAsyncThunk(
  "facilities/delete",
  async (id: string) => {
    return new Promise<string>((resolve) => setTimeout(() => resolve(id), 500))
  }
)

export const addFacilityDocument = createAsyncThunk(
  "facilities/addDocument",
  async ({ facilityId, document }: { facilityId: string; document: FacilityDocument }, { getState }) => {
    const state = getState() as RootState
    const facility = state.facilities.facilities.find(f => f.id === facilityId)

    if (!facility) throw new Error("Facility not found")

    return new Promise<{ facilityId: string; document: FacilityDocument }>((resolve) => {
      setTimeout(() => {
        resolve({ facilityId, document })
      }, 300)
    })
  }
)

export const deleteFacilityDocument = createAsyncThunk(
  "facilities/deleteDocument",
  async ({ facilityId, documentId }: { facilityId: string; documentId: string }, { getState }) => {
    const state = getState() as RootState
    const facility = state.facilities.facilities.find(f => f.id === facilityId)

    if (!facility) throw new Error("Facility not found")

    return new Promise<{ facilityId: string; documentId: string }>((resolve) => {
      setTimeout(() => {
        resolve({ facilityId, documentId })
      }, 300)
    })
  }
)

export const facilitySlice = createSlice({
  name: "facilities",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createFacility.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createFacility.fulfilled, (state, action) => {
        state.facilities.push(action.payload)
        state.loading = false
      })
      .addCase(createFacility.rejected, (state, action) => {
        state.loading = false
        state.error = (action.payload as string) || action.error.message || null
      })

      .addCase(updateFacility.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateFacility.fulfilled, (state, action) => {
        const index = state.facilities.findIndex(f => f.id === action.payload.id)
        if (index !== -1) {
          state.facilities[index] = action.payload
        }
        state.loading = false
      })
      .addCase(updateFacility.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || null
      })

      .addCase(deleteFacility.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteFacility.fulfilled, (state, action) => {
        state.facilities = state.facilities.filter(f => f.id !== action.payload)
        state.loading = false
      })
      .addCase(deleteFacility.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || null
      })

      .addCase(addFacilityDocument.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(addFacilityDocument.fulfilled, (state, action) => {
        const facility = state.facilities.find(f => f.id === action.payload.facilityId)
        if (facility) {
          if (!facility.documents) {
            facility.documents = []
          }
          facility.documents.push(action.payload.document)
          facility.updatedAt = new Date().toISOString()
        }
        state.loading = false
      })
      .addCase(addFacilityDocument.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || null
      })

      .addCase(deleteFacilityDocument.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteFacilityDocument.fulfilled, (state, action) => {
        const facility = state.facilities.find(f => f.id === action.payload.facilityId)
        if (facility && facility.documents) {
          facility.documents = facility.documents.filter((d: any) => d.id !== action.payload.documentId)
          facility.updatedAt = new Date().toISOString()
        }
        state.loading = false
      })
      .addCase(deleteFacilityDocument.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || null
      })
  }
})

export default facilitySlice.reducer