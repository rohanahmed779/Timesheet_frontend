// import api from './AxiosApi'
// import type { UserDTO } from '../models/index'

// export const AdminAPI = {
//   createFreelancer: (dto: UserDTO) => api.post('/Freelancer/Post', dto),
//   updateFreelancer: (id: string, dto: UserDTO) => api.put(`/Freelancer/Update/${id}`, dto),
//   getFreelancers: () => api.get('/Freelancer/Get'),
//   deleteFreelancer: (id:string) => api.delete(`/Freelancer/Delete/${id}`),

//   approveRejectTimesheet: (dto: { timesheet_ID: number; status: 'Approved' | 'Rejected' }) =>
//     api.post('/AdminTimesheet/ApproveRejectTimesheet/{timesheetId}', dto), 
//   getAllTimesheets: () => api.get('/AdminTimesheet/GetSubmittedTimesheets') 

// }


import api from './AxiosApi'
import type { UserDTO, TimesheetApprovalDTO } from '../models/index'

export const AdminAPI = {
  createFreelancer: (dto: UserDTO) => api.post('/Freelancer/Post', dto),
  updateFreelancer: (id: string, dto: UserDTO) => api.put(`/Freelancer/Update/${id}`, dto),
  getFreelancers: () => api.get('/Freelancer/Get'),
  deleteFreelancer: (id: string) => api.delete(`/Freelancer/Delete/${id}`),

approveRejectTimesheet: (dto: TimesheetApprovalDTO) =>
  api.post(`/AdminTimesheet/ApproveRejectTimesheet/${dto.timesheet_ID}?action=${dto.status}`),
    

  getAllTimesheets: () => api.get('/AdminTimesheet/GetSubmittedTimesheetsByFreelancer')
}