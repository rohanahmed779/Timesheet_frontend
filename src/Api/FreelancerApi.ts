// import api from './AxiosApi'
// import type{ TSdto } from '../models'

// export const FreelancerAPI = {
//   postTimesheet: (dto: TSdto) => api.post('/Timesheet', dto), 
//   getTimesheets: () => api.get('/api/Timesheet/{year}/{month}'),                  
//   updateTimesheet: (dto: TSdto) => api.put('/Timesheet', dto), 
//   getMonthlySummary: (year: number, month: number) =>
//     api.get(`/Timesheet/Summary?year=${year}&month=${month}`)  //need to look at this error for year and month
// }


// import api from './AxiosApi'
// import type { TSdto } from '../models'

// export const FreelancerAPI = {
//   postTimesheet: (dto: TSdto) => api.post('/Timesheet', dto),
  
//   getTimesheets: (year: number, month: number) => 
//     api.get(`/Timesheet/${year}/${month}`),

//   updateTimesheet: (dto: TSdto) => api.put('/Timesheet', dto),
  
//    submitTimesheet: (dto: { month: number; year: number }) =>
//     api.post(`/Timesheet/Submit/${year}/${month}`, dto) 

  
// }


// FreelancerAPI.ts
import api from './AxiosApi'
import type { TSdto } from '../models/index'

export const FreelancerAPI = {
  postTimesheet: (dto: TSdto) => api.post('/Timesheet', dto),

  getTimesheets: (year: number, month: number) =>
    api.get(`/Timesheet/${year}/${month}`),

  updateTimesheet: (dto: TSdto) => api.put('/Timesheet', dto),

  submitTimesheet: (year: number, month: number) =>
        api.post(`/Timesheet/Submit/${year}/${month}`),

}


