import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { User, UserRole } from "lib/types"

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

const initialState: AuthState = {
  user: { id: "001", name: "Bhupendra", role: "admin", email: "" },
  isAuthenticated: false,
  isLoading: true,
  error: null,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    switchRole: (state, action: PayloadAction<UserRole>) => {
      if (state.user) {
        state.user.role = action.payload
      }
    },
    clearError: (state) => {
      state.error = null
    },
  },

})

export const { switchRole, clearError } = authSlice.actions
export default authSlice.reducer
