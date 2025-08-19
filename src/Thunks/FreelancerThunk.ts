/* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// import {start, setTimesheets, setSummary, setInfo, setError} from '../Slices/FreelancerSlice'
// import type { AppDispatch } from '../store'
// import { FreelancerAPI } from '../Api/FreelancerApi'
// import type {  TSdto  } from '../models/index'

// export const fetchTimesheets = () => async (dispatch: AppDispatch) => {
//   try { dispatch(start()); const res = await FreelancerAPI.getTimesheets(); dispatch(setTimesheets(res.data)) }
//   catch(err:any){ dispatch(setError(err?.response?.data || err.message)) }
// }

// export const postTimesheet = (dto: TSdto) => async (dispatch: AppDispatch) => {
//   try { dispatch(start()); const res = await FreelancerAPI.postTimesheet(dto); dispatch(setInfo(String(res.data))); dispatch(fetchTimesheets() as any) }
//   catch(err:any){ dispatch(setError(err?.response?.data || err.message)) }
// }

// export const updateTimesheet = (dto: TSdto) => async (dispatch: AppDispatch) => {
//   try { dispatch(start()); const res = await FreelancerAPI.updateTimesheet(dto); dispatch(setInfo(String(res.data))); dispatch(fetchTimesheets() as any) }
//   catch(err:any){ dispatch(setError(err?.response?.data || err.message)) }
// }

// export const fetchMonthlySummary = (year: number, month: number) => async (dispatch: AppDispatch) => {
//   try { dispatch(start()); const res = await FreelancerAPI.getMonthlySummary(year, month); dispatch(setSummary(res.data)) }
//   catch(err:any){ dispatch(setError(err?.response?.data || err.message)) }
// }


// FreelancerThunk.ts
// import {start, setTimesheets, setSummary, setInfo, setError} from '../Slices/FreelancerSlice'
// import type { AppDispatch } from '../store'
// import { FreelancerAPI } from '../Api/FreelancerApi'
// import type { TSdto } from '../models/index'

// // Fetch timesheets for a specific month/year
// export const fetchTimesheets = (year: number, month: number) => async (dispatch: AppDispatch) => {
//   try {
//     dispatch(start())
//     const res = await FreelancerAPI.getTimesheets(year, month)
// console.log("API Response:", res.data)
//     // If API returns just an array, use res.data directly
//     dispatch(setTimesheets(res.data.timesheets))  

//     // If API also includes summary, make sure it's actually in response
//     if (res.data.summary) {
//       dispatch(setSummary(res.data.summary))
//     }

//   } catch(err:any){
//     dispatch(setError(err?.response?.data || err.message))
//   }
// }


// export const postTimesheet = (dto: TSdto) => async (dispatch: AppDispatch) => {
//   try {
//     dispatch(start())
//     const res = await FreelancerAPI.postTimesheet(dto)
//     dispatch(setInfo(String(res.data)))
//     // refetch for the same month/year after adding
//     const dateObj = new Date(dto.date)
//     await dispatch(fetchTimesheets(dateObj.getFullYear(), dateObj.getMonth() + 1) as any)
//   } catch(err:any){
//     dispatch(setError(err?.response?.data || err.message))
//   }
// }

// export const updateTimesheet = (dto: TSdto) => async (dispatch: AppDispatch) => {
//   try {
//     dispatch(start())
//     const res = await FreelancerAPI.updateTimesheet(dto)
//     dispatch(setInfo(String(res.data)))
//     const dateObj = new Date(dto.date)
//     await dispatch(fetchTimesheets(dateObj.getFullYear(), dateObj.getMonth() + 1) as any)
//   } catch(err:any){
//     dispatch(setError(err?.response?.data || err.message))
//   }
// }



import { start, setTimesheets, setSummary, setInfo, setError } from '../Slices/FreelancerSlice'
import type { AppDispatch } from '../store'
import { FreelancerAPI } from '../Api/FreelancerApi'
import type { TSdto } from '../models/index'

// Fetch timesheets for a specific month/year
export const fetchTimesheets = (year: number, month: number) => async (dispatch: AppDispatch) => {
  try {
    dispatch(start())
    const res = await FreelancerAPI.getTimesheets(year, month)
    dispatch(setTimesheets(res.data.timesheets))  
    if (res.data.summary) dispatch(setSummary(res.data.summary))
  } catch(err:any){
    dispatch(setError(err?.response?.data || err.message))
  }
}

export const postTimesheet = (dto: TSdto) => async (dispatch: AppDispatch) => {
  try {
    dispatch(start())
    const res = await FreelancerAPI.postTimesheet(dto)
    dispatch(setInfo(String(res.data)))
    const dateObj = new Date(dto.date)
    await dispatch(fetchTimesheets(dateObj.getFullYear(), dateObj.getMonth() + 1) as any)
  } catch(err:any){
    dispatch(setError(err?.response?.data || err.message))
  }
}

export const updateTimesheet = (dto: TSdto) => async (dispatch: AppDispatch) => {
  try {
    dispatch(start())
    const res = await FreelancerAPI.updateTimesheet(dto)
    dispatch(setInfo(String(res.data)))
    const dateObj = new Date(dto.date)
    await dispatch(fetchTimesheets(dateObj.getFullYear(), dateObj.getMonth() + 1) as any)
  } catch(err:any){
    dispatch(setError(err?.response?.data || err.message))
  }
}

// Submit monthly timesheet for admin approval
export const submitMonthlyTimesheet = (year: number, month: number) => async (dispatch: AppDispatch) => {
  try {
    dispatch(start())
    const res = await FreelancerAPI.submitTimesheet(year, month)
    dispatch(setInfo(String(res.data)))
    await dispatch(fetchTimesheets(year, month) as any)
  } catch (err: any) {
    dispatch(setError(err?.response?.data || err.message))
  }
}
