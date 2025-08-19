// import  { createSlice, type PayloadAction } from '@reduxjs/toolkit'
// //import { AxiosError, AxiosResponse } from 'axios';

// interface FreelancerItem { id: string; name: string; email: string; phoneNumber?: string }
// interface AdminState {
//   freelancers: FreelancerItem[];
//   loading: boolean;
//   error?: string;
//   info?: string;
// }

// const initialState: AdminState = {
//   freelancers: [],
//   loading: false
// }

// const adminSlice = createSlice({
//   name: 'admin',
//   initialState,
//   reducers: {
//     start(state){ state.loading = true; state.error = undefined; state.info = undefined },
//     setFreelancers(state, action: PayloadAction<FreelancerItem[]>) {
//       state.freelancers = action.payload; state.loading = false
//     },
//     setInfo(state, action: PayloadAction<string>) { state.info = action.payload; state.loading = false },
//     setError(state, action: PayloadAction<string>){ state.error = action.payload; state.loading = false }
//   }
// })

// export const { start, setFreelancers, setError, setInfo } = adminSlice.actions
// export default adminSlice.reducer


import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { FreelancerItem, TimesheetItem } from '../models'

interface AdminState {
  freelancers: FreelancerItem[]
  timesheets: TimesheetItem[]
  loading: boolean
  error?: string
  info?: string
}

const initialState: AdminState = {
  freelancers: [],
  timesheets: [],
  loading: false
}

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    start(state) {
      state.loading = true
      state.error = undefined
      state.info = undefined
    },
    setFreelancers(state, action: PayloadAction<FreelancerItem[]>) {
      state.freelancers = action.payload
      state.loading = false
    },
    setTimesheets(state, action: PayloadAction<TimesheetItem[]>) {
      state.timesheets = action.payload
      state.loading = false
    },
    setInfo(state, action: PayloadAction<string>) {
      state.info = action.payload
      state.loading = false
    },
    setError(state, action: PayloadAction<string>) {
      state.error = action.payload
      state.loading = false
    },
    updateTimesheetStatus(
      state,
      action: PayloadAction<{ timesheet_ID: number; action: 'Approve' | 'Reject' }>
    ) {
      const tsIndex = state.timesheets.findIndex(ts => ts.timesheet_ID === action.payload.timesheet_ID)
      if (tsIndex !== -1) {
        state.timesheets[tsIndex].status = action.payload.action
      }
      state.loading = false
    }
  }
})

export const { start, setFreelancers, setTimesheets, setInfo, setError, updateTimesheetStatus } =
  adminSlice.actions
export default adminSlice.reducer



































