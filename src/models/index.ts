export interface UserDTO { name: string; email: string; password: string; contact?: string }
export interface LoginDTO { email: string; password: string }

export interface TSentryDTO { client_ID: number; hourType_ID: number; hoursWorked: number }
export interface TSdto { date: string; total_Hours: number; comments?: string; entries: TSentryDTO[] }


export interface TSentryFullDTO {
  client_ID?: number
  clientName: string   
  hourType_ID?: number
  hourTypeName: string 
  hoursWorked: number
}

export interface TSFullDTO {
  timesheet_ID: number
  freelancerId?: string
  freelancerName: string
  freelancerEmail: string
  date: string
  total_Hours?: number
  comments?: string
  status: 'Draft' | 'Submitted' | 'Approve' | 'Reject'
  entries: TSentryFullDTO[]
}



export interface SummaryDTO {
  totalHours: number;
  totalRegularHours: number;
  totalOvertimeHours: number;
}


export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  userName: string;
  role: string[];
}

export interface TimesheetApprovalDTO {
  timesheet_ID: number | string    
  status: 'Approve' | 'Reject' 
  comments?: string               
}

export interface AdminTimesheetDTO {
  timesheet_ID: number
  freelancerId: string
  freelancerName: string
  freelancerEmail: string
  date: string
  total_Hours: number
  comments?: string
  entries: TSentryFullDTO[]
  status: 'Draft' | 'Submitted' | 'Approve' | 'Reject'
}


export interface FreelancerItem {
  id: string
  name: string
  email: string
  phoneNumber?: string
}

export interface TimesheetItem {
  timesheet_ID: number
  freelancerId: string
  freelancerName: string
  freelancerEmail: string
  clientName:string
  hourTypeName:string
  hoursWorked:number
  date: string
  total_Hours?: number
  comments?: string
  entries: TSentryFullDTO[]
  status: 'Draft' | 'Submitted' | 'Approve' | 'Reject'
}