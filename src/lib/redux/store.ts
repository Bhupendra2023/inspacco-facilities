import { configureStore } from "@reduxjs/toolkit"
import facilityReducer from "./slice/facilitySlice"
import authReducer from "./slice/authSlice"

export const store = configureStore({
  reducer: {
    facilities: facilityReducer,
    auth: authReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
