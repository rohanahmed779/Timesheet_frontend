import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { TSFullDTO, SummaryDTO } from '../models/index'

interface FreelancerState {
  timesheets: TSFullDTO[];
  summary: SummaryDTO | null;
  loading: boolean;
  error?: string;
  info?: string;
}

const initialState: FreelancerState = {
  timesheets: [],
  summary: null,
  loading: false
}

const freelancerSlice = createSlice({
  name: 'freelancer',
  initialState,
  reducers: {
    start(state){ state.loading = true; state.error = undefined; state.info = undefined },
    setTimesheets(state, action: PayloadAction<TSFullDTO[]>) { state.timesheets = action.payload; state.loading = false },
    setSummary(state, action: PayloadAction<SummaryDTO | null>) { state.summary = action.payload; state.loading = false },
    setInfo(state, action: PayloadAction<string>) { state.info = action.payload; state.loading = false },
    setError(state, action: PayloadAction<string>){ state.error = action.payload; state.loading = false },
    clearFreelancerState(state) {
      state.timesheets = []
      state.summary = null
      state.error = undefined
      
    }
  }
  })

export const { start, setTimesheets, setSummary, setError, setInfo } = freelancerSlice.actions
export default freelancerSlice.reducer


