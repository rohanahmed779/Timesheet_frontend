/* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// import {start, setFreelancers, setInfo, setError} from '../Slices/AdminSlice'
// import type { AppDispatch } from '../store'
// import { AdminAPI } from '../Api/AdminApi'
// import type {  UserDTO  } from '../models/index'


// export const fetchFreelancers = () => async (dispatch: AppDispatch) => {
//   try {
//     dispatch(start())
    
//     const res = await AdminAPI.getFreelancers()
//     dispatch(setFreelancers(res.data))
//   } catch (err:any) {
//     dispatch(setError(err?.response?.data || err.message))
//   }
// }

// export const createFreelancer = (dto: UserDTO) => async (dispatch: AppDispatch) => {
//   try {
//     dispatch(start())
//     const res = await AdminAPI.createFreelancer(dto)
//     dispatch(setInfo(String(res.data)))
//     dispatch(fetchFreelancers() as any)
//   } catch (err:any) {
//     dispatch(setError(err?.response?.data || err.message))
//   }
// }

// export const updateFreelancer = (id: string, dto: UserDTO) => async (dispatch: AppDispatch) => {
//   try {
//     dispatch(start())
//    const res = await AdminAPI.updateFreelancer(id, dto)
//     dispatch(setInfo(String(res.data)))
//     dispatch(fetchFreelancers() as any)
//   } catch (err:any) {
//     dispatch(setError(err?.response?.data || err.message))
//   }
// }

// export const deleteFreelancer = (id: string) => async (dispatch: AppDispatch) => {  
//   try {
//     dispatch(start())
//     const res = await AdminAPI.deleteFreelancer(id)
//     dispatch(setInfo(String(res.data)))
//     dispatch(fetchFreelancers() as any)
//   } catch (err:any) {
//     dispatch(setError(err?.response?.data || err.message))
//   }
// }


import { start, setFreelancers, setTimesheets, setInfo, setError } from '../Slices/AdminSlice'
import type { AppDispatch } from '../store'
import { AdminAPI } from '../Api/AdminApi'
import type { TimesheetApprovalDTO, UserDTO } from '../models/index'

export const fetchFreelancers = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(start())
    const res = await AdminAPI.getFreelancers()
    dispatch(setFreelancers(res.data))
  } catch (err:any) {
    dispatch(setError(err?.response?.data || err.message))
  }
}

export const createFreelancer = (dto: UserDTO) => async (dispatch: AppDispatch) => {
  try {
    dispatch(start())
    const res = await AdminAPI.createFreelancer(dto)
    dispatch(setInfo(String(res.data)))
    dispatch(fetchFreelancers() as any)
  } catch (err:any) {
    dispatch(setError(err?.response?.data || err.message))
  }
}

export const updateFreelancer = (id: string, dto: UserDTO) => async (dispatch: AppDispatch) => {
  try {
    dispatch(start())
    const res = await AdminAPI.updateFreelancer(id, dto)
    dispatch(setInfo(String(res.data)))
    dispatch(fetchFreelancers() as any)
  } catch (err:any) {
    dispatch(setError(err?.response?.data || err.message))
  }
}

export const deleteFreelancer = (id: string) => async (dispatch: AppDispatch) => {  
  try {
    dispatch(start())
    const res = await AdminAPI.deleteFreelancer(id)
    dispatch(setInfo(String(res.data)))
    dispatch(fetchFreelancers() as any)
  } catch (err:any) {
    dispatch(setError(err?.response?.data || err.message))
  }
}

// export const fetchTimesheetsForAdmin = () => async (dispatch: AppDispatch) => {
//   try {
//     dispatch(start())
//     const res = await AdminAPI.getAllTimesheets()
//     dispatch(setTimesheets(res.data))
//   } catch (err: any) {
//     dispatch(setError(err?.response?.data || err.message))
//   }
// }


export const fetchTimesheetsForAdmin = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(start())
    const res = await AdminAPI.getAllTimesheets()

    const allTimesheets = res.data.flatMap((freelancer: any) =>
      freelancer.timesheets.map((ts: any) => ({
        timesheet_ID: ts.timesheet_ID, 
        freelancerId: freelancer.freelancerId,
        freelancerName: freelancer.freelancerName,
        freelancerEmail: freelancer.freelancerEmail,
        date: ts.date,
        comments: ts.comments,
        total_Hours: ts.total_Hours,
        entries: ts.entries,
         status: ts.status || 'Submitted'
      }))
    )

    dispatch(setTimesheets(allTimesheets))
  } catch (err: any) {
    dispatch(setError(err?.response?.data || err.message))
  }
}


export const approveRejectTimesheet = (dto: TimesheetApprovalDTO) => async (dispatch: AppDispatch) => {
  try {
    dispatch(start())
    const res = await AdminAPI.approveRejectTimesheet(dto)

    const msg = typeof res.data === 'string' ? res.data : res.data.title || 'Action completed'
    dispatch(setInfo(msg))

    // Refresh timesheets after approval/rejection
    await dispatch(fetchTimesheetsForAdmin() as any)
  } catch (err: any) {
    dispatch(setError(err?.response?.data?.title || err?.message || 'Error'))
  }
}
