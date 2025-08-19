

import { configureStore } from '@reduxjs/toolkit'
import authReducer from './Slices/AuthSlice'
import adminReducer from './Slices/AdminSlice'
import freelancerReducer from './Slices/FreelancerSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    admin: adminReducer,
    freelancer: freelancerReducer
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
