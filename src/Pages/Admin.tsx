/* eslint-disable @typescript-eslint/no-explicit-any */
// import  { useEffect, useState } from 'react'
// import { useAppDispatch, useAppSelector } from '../hooks'
// import { fetchFreelancers, createFreelancer, deleteFreelancer, updateFreelancer } from '../Thunks/AdminThunk'
// /* eslint-disable @typescript-eslint/no-explicit-any */

// export const AdminDashboard = () => {
//   const { freelancers, loading, error, info } = useAppSelector(s=>s.admin)
//     const { token } = useAppSelector(s => s.auth); 

//   const dispatch = useAppDispatch()
//   const [form, setForm] = useState({ name:'', email:'', password:'', contact:'' })
//   const [editId, setEditId] = useState<string | null>(null)

//   useEffect(() => {
//     if (token) {
//       dispatch(fetchFreelancers() as any);
//     }
//   }, [token, dispatch]);



//   useEffect(()=>{ dispatch(fetchFreelancers() as any) }, [dispatch])

//   const handleCreateOrUpdate = async () => {
//     if (editId) {
//       await dispatch(updateFreelancer(editId, form) as any)
//       setEditId(null)
//     } else {
//       await dispatch(createFreelancer(form) as any)
//     }
//     setForm({ name:'', email:'', password:'', contact:'' })
//   } 

//   return (
//     <div>
//       <h3>Admin Dashboard</h3>

//       <div className="row" style={{marginBottom:12}}>
//         {error && <div style={{color:'#b91c1c'}}>{error}</div>}
//         {info && <div style={{color:'#065f46'}}>{info}</div>}
//       </div>

//       <div className="row" style={{alignItems:'flex-start'}}>
//         <div className="card" style={{flex:1}}>
//           <h4>{editId ? 'Update Freelancer' : 'Create Freelancer'}</h4>
//           <div className="row">
//             <input className="input" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})}/>
//           </div>
//           <div className="row" style={{marginTop:8}}>
//             <input className="input" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/>
//           </div>
//           <div className="row" style={{marginTop:8}}>
//             <input className="input" placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})}/>
//           </div>
//           <div className="row" style={{marginTop:8}}>
//             <input className="input" placeholder="Contact" value={form.contact} onChange={e=>setForm({...form, contact:e.target.value})}/>
//           </div>
//           <div style={{marginTop:8}}>
//             <button className="button" onClick={handleCreateOrUpdate} disabled={loading}>
//               {editId ? 'Save Changes' : 'Create'}
//             </button>
//             {editId && <button className="button" style={{marginLeft:8, background:'#6b7280'}} onClick={() => { setEditId(null); setForm({ name:'', email:'', password:'', contact:'' })}}>Cancel</button>}
//           </div>
//         </div>

//         <div className="card" style={{flex:2}}>
//           <h4>Freelancers</h4>
//           {loading ? <div>Loading...</div> : (
//             <table className="table">
//               <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th style={{width:200}}>Actions</th></tr></thead>
//               <tbody>
//                 {freelancers.map((f:any)=> (
//                   <tr key={f.id}>
//                     <td>{f.name}</td>
//                     <td>{f.email}</td>
//                     <td>{f.phoneNumber}</td>
//                     <td>
//                       <button className="button" onClick={() => { setEditId(f.id); setForm({ name:f.name, email:f.email, password:'', contact:f.phoneNumber || '' })}}>Edit</button>
//                       <button className="button" style={{marginLeft:8, background:'#b91c1c'}} onClick={() => dispatch(deleteFreelancer(f.id) as any)}>Delete</button> 
//                     </td> 
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }
// export default AdminDashboard





// import { useEffect, useState } from 'react'
// import { useAppDispatch, useAppSelector } from '../hooks'
// import {
//   fetchFreelancers,
//   createFreelancer,
//   updateFreelancer,
//   deleteFreelancer,
//   fetchTimesheetsForAdmin,
//   approveRejectTimesheet
// } from '../Thunks/AdminThunk'
// import type { UserDTO, TimesheetApprovalDTO } from '../models/index'

// const AdminDashboard = () => {
//   const dispatch = useAppDispatch()
//   const { freelancers, timesheets, loading, error, info } = useAppSelector(s => s.admin)
//   const { token } = useAppSelector(s => s.auth)

//   const [form, setForm] = useState({ name: '', email: '', password: '', contact: '' })
//   const [editId, setEditId] = useState<string | null>(null)

//   useEffect(() => {
//     if (token) {
//       dispatch(fetchFreelancers() as any)
//       dispatch(fetchTimesheetsForAdmin() as any)
//     }
//   }, [token, dispatch])

//   const handleCreateOrUpdate = async () => {
//     const dto: UserDTO = { ...form }
//     if (editId) {
//       await dispatch(updateFreelancer(editId, dto) as any)
//       setEditId(null)
//     } else {
//       await dispatch(createFreelancer(dto) as any)
//     }
//     setForm({ name: '', email: '', password: '', contact: '' })
//   }

//   const handleApproveReject = async (timesheetId: number | string, status: 'Approved' | 'Rejected') => {
//     const dto: TimesheetApprovalDTO = { timesheetId, status }
//     await dispatch(approveRejectTimesheet(dto) as any)
//   }

//   const handleEditFreelancer = (f: any) => {
//     setEditId(f.id)
//     setForm({ name: f.name, email: f.email, password: '', contact: f.phoneNumber || '' })
//   }

//   return (
//     <div>
//       <h3>Admin Dashboard</h3>

//       {error && <div style={{ color: '#b91c1c', marginBottom: 8 }}>{error}</div>}
//       {info && <div style={{ color: '#065f46', marginBottom: 8 }}>{info}</div>}

//       <div className="card" style={{ marginBottom: 16 }}>
//         <h4>{editId ? 'Update Freelancer' : 'Create Freelancer'}</h4>
//         <div>
//           <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
//         </div>
//         <div style={{ marginTop: 8 }}>
//           <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
//         </div>
//         <div style={{ marginTop: 8 }}>
//           <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
//         </div>
//         <div style={{ marginTop: 8 }}>
//           <input placeholder="Contact" value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} />
//         </div>
//         <div style={{ marginTop: 8 }}>
//           <button onClick={handleCreateOrUpdate} disabled={loading}>
//             {editId ? 'Save Changes' : 'Create'}
//           </button>
//           {editId && (
//             <button style={{ marginLeft: 8, background: '#6b7280' }} onClick={() => { setEditId(null); setForm({ name: '', email: '', password: '', contact: '' }) }}>
//               Cancel
//             </button>
//           )}
//         </div>
//       </div>

//       <div className="card" style={{ marginBottom: 16 }}>
//         <h4>Freelancers</h4>
//         {loading && !freelancers.length ? <div>Loading...</div> : (
//           <table className="table">
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Email</th>
//                 <th>Phone</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {freelancers.map(f => (
//                 <tr key={f.id}>
//                   <td>{f.name}</td>
//                   <td>{f.email}</td>
//                   <td>{f.phoneNumber}</td>
//                   <td>
//                     <button onClick={() => handleEditFreelancer(f)}>Edit</button>
//                     <button style={{ marginLeft: 8, background: '#b91c1c' }} onClick={() => dispatch(deleteFreelancer(f.id) as any)}>Delete</button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>

//       <div className="card">
//         <h4>Submitted Timesheets</h4>
//         {loading && !timesheets.length ? <div>Loading...</div> : (
//           <table className="table">
//             <thead>
//               <tr>
//                 <th>Date</th>
//                 <th>Freelancer</th>
//                 <th>Email</th>
//                 <th>Total Hours</th>
//                 <th>Comments</th>
//                 <th>status</th>

//               </tr>
//             </thead>
//             <tbody>
//               {timesheets.map(ts => (
//                 <tr key={ts.timesheet_ID}>
//                   <td>{ts.date}</td>
//                   <td>{ts.freelancerName}</td>
//                   <td>{ts.freelancerEmail}</td>
//                   <td>{ts.total_Hours || 0}</td>
//                   <td>{ts.comments}</td>
//                   <td>{ts.status}</td>
//                   <td>
//                     {ts.status === 'Submitted' && (
//                       <>
//                         <button onClick={() => handleApproveReject(ts.timesheet_ID, 'Approved')}>Approve</button>
//                         <button style={{ marginLeft: 8 }} onClick={() => handleApproveReject(ts.timesheet_ID, 'Rejected')}>Reject</button>
//                       </>
//                     )}
//                   </td>
//                 </tr>
//               ))}
//               {!timesheets.length && (
//                 <tr>
//                   <td colSpan={7}>No submitted timesheets.</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   )
// }

// export default AdminDashboard





// import { useEffect, useState } from 'react'
// import { useAppDispatch, useAppSelector } from '../hooks'
// import {
//   fetchFreelancers,
//   createFreelancer,
//   updateFreelancer,
//   deleteFreelancer,
//   fetchTimesheetsForAdmin,
//   approveRejectTimesheet
// } from '../Thunks/AdminThunk'
// import type { UserDTO, TimesheetApprovalDTO, TimesheetItem, SummaryDTO } from '../models/index'

// const AdminDashboard = () => {
//   const dispatch = useAppDispatch()
//   const { freelancers, timesheets, loading, error, info } = useAppSelector(s => s.admin)
//   const { token } = useAppSelector(s => s.auth)

//   const [form, setForm] = useState<UserDTO>({ name: '', email: '', password: '', contact: '' })
//   const [editId, setEditId] = useState<string | null>(null)

//   useEffect(() => {
//     if (token) {
//       dispatch(fetchFreelancers() as any)
//       dispatch(fetchTimesheetsForAdmin() as any)
//     }
//   }, [token, dispatch])

//   const handleCreateOrUpdate = async () => {
//     const dto: UserDTO = { ...form }
//     if (editId) {
//       await dispatch(updateFreelancer(editId, dto) as any)
//       setEditId(null)
//     } else {
//       await dispatch(createFreelancer(dto) as any)
//     }
//     setForm({ name: '', email: '', password: '', contact: '' })
//   }

//   const handleApproveReject = async (timesheetId: number, status: 'Approved' | 'Rejected') => {
//     const dto: TimesheetApprovalDTO = { timesheetId, status }
//     await dispatch(approveRejectTimesheet(dto) as any)
//   }

//   const handleEditFreelancer = (f: any) => {
//     setEditId(f.id)
//     setForm({ name: f.name, email: f.email, password: '', contact: f.phoneNumber || '' })
//   }

//   // Group timesheets by freelancer
//   const groupedTimesheets = timesheets.reduce<Record<string, TimesheetItem[]>>((acc, ts) => {
//     if (!acc[ts.freelancerId!]) acc[ts.freelancerId!] = []
//     acc[ts.freelancerId!].push(ts)
//     return acc
//   }, {})

//   // Compute summary for a freelancer
//   const computeSummary = (tsList: TimesheetItem[]): SummaryDTO => {
//     let totalHours = 0, totalRegularHours = 0, totalOvertimeHours = 0
//     tsList.forEach(ts => {
//       totalHours += ts.total_Hours || 0
//       ts.entries.forEach(e => {
//         if (e.hourTypeName.toLowerCase().includes('overtime')) totalOvertimeHours += e.hoursWorked
//         else totalRegularHours += e.hoursWorked
//       })
//     })
//     return { totalHours, totalRegularHours, totalOvertimeHours }
//   }

//   return (
//     <div style={{ padding: 16 }}>
//       <h3>Admin Dashboard</h3>

//       {error && <div style={{ color: '#b91c1c', marginBottom: 8 }}>{error}</div>}
//       {info && <div style={{ color: '#065f46', marginBottom: 8 }}>{info}</div>}

//       <div className="card" style={{ marginBottom: 16 }}>
//         <h4>{editId ? 'Update Freelancer' : 'Create Freelancer'}</h4>
//         <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
//         <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ marginTop: 8 }} />
//         <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} style={{ marginTop: 8 }} />
//         <input placeholder="Contact" value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} style={{ marginTop: 8 }} />
//         <div style={{ marginTop: 8 }}>
//           <button onClick={handleCreateOrUpdate} disabled={loading}>{editId ? 'Save Changes' : 'Create'}</button>
//           {editId && <button style={{ marginLeft: 8, background: '#6b7280' }} onClick={() => { setEditId(null); setForm({ name: '', email: '', password: '', contact: '' }) }}>Cancel</button>}
//         </div>
//       </div>

//       {/* Freelancers List */}
//       <div className="card" style={{ marginBottom: 16 }}>
//         <h4>Freelancers</h4>
//         {loading && !freelancers.length ? <div>Loading...</div> : (
//           <table className="table">
//             <thead>
//               <tr><th>Name</th><th>Email</th><th>Phone</th><th>Actions</th></tr>
//             </thead>
//             <tbody>
//               {freelancers.map(f => (
//                 <tr key={f.id}>
//                   <td>{f.name}</td>
//                   <td>{f.email}</td>
//                   <td>{f.phoneNumber}</td>
//                   <td>
//                     <button onClick={() => handleEditFreelancer(f)}>Edit</button>
//                     <button style={{ marginLeft: 8, background: '#b91c1c' }} onClick={() => dispatch(deleteFreelancer(f.id) as any)}>Delete</button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>

//       {/* Submitted Timesheets */}
//       <div className="card">
//         <h4>Submitted Timesheets</h4>
//         {loading && !timesheets.length ? <div>Loading...</div> : (
//           Object.entries(groupedTimesheets).map(([freelancerId, tsList]) => {
//             const summary = computeSummary(tsList)
//             return (
//               <div key={freelancerId} className="card" style={{ marginBottom: 16 }}>
//                 <h5>{tsList[0].freelancerName} ({tsList[0].freelancerEmail})</h5>
//                 {tsList.map(ts => (
//                   <table className="table" key={ts.timesheet_ID} style={{ marginBottom: 8 }}>
//                     <thead>
//                       <tr>
//                         <th>Date</th><th>Comments</th><th>Total Hours</th><th>Entries</th><th>status</th><th>Action</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       <tr>
//                         <td>{ts.date}</td>
//                         <td>{ts.comments}</td>
//                         <td>{ts.total_Hours}</td>
//                         <td>
//                           <ul>
//                             {ts.entries.map((e, idx) => (
//                               <li key={idx}>{e.clientName} - {e.hourTypeName} - {e.hoursWorked}h</li>
//                             ))}
//                           </ul>
//                         </td>
//                         <td>{ts.status}</td>
//                         <td>
//                           {ts.status === 'Submitted' && (
//                             <>
//                               <button onClick={() => handleApproveReject(ts.timesheet_ID!, 'Approved')}>Approve</button>
//                               <button style={{ marginLeft: 8 }} onClick={() => handleApproveReject(ts.timesheet_ID!, 'Rejected')}>Reject</button>
//                             </>
//                           )}
//                         </td>
//                       </tr>
//                     </tbody>
//                   </table>
//                 ))}
//                 <div style={{ fontWeight: 'bold' }}>
//                   Summary: Total Hours: {summary.totalHours}, Regular: {summary.totalRegularHours}, Overtime: {summary.totalOvertimeHours}
//                 </div>
//               </div>
//             )
//           })
//         )}
//       </div>
//     </div>
//   )
// }

// export default AdminDashboard






import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../hooks'
import {
  fetchFreelancers,
  createFreelancer,
  updateFreelancer,
  deleteFreelancer,
  fetchTimesheetsForAdmin,
  approveRejectTimesheet
} from '../Thunks/AdminThunk'
import type { UserDTO, TimesheetApprovalDTO } from '../models/index'

const AdminDashboard = () => {
  const dispatch = useAppDispatch()
  const { freelancers, timesheets, loading, error, info } = useAppSelector(s => s.admin)
  const { token } = useAppSelector(s => s.auth)

  const [form, setForm] = useState({ name: '', email: '', password: '', contact: '' })
  const [editId, setEditId] = useState<string | null>(null)

  useEffect(() => {
    if (token) {
      dispatch(fetchFreelancers() as any)
      dispatch(fetchTimesheetsForAdmin() as any)
    }
  }, [token, dispatch])

  const handleCreateOrUpdate = async () => {
    const dto: UserDTO = { ...form }
    if (editId) {
      await dispatch(updateFreelancer(editId, dto) as any)
      setEditId(null)
    } else {
      await dispatch(createFreelancer(dto) as any)
    }
    setForm({ name: '', email: '', password: '', contact: '' })
  }

  const handleApproveReject = async (timesheet_ID: number | string, status: 'Approve' | 'Reject') => {
    const dto: TimesheetApprovalDTO = { timesheet_ID, status }
    await dispatch(approveRejectTimesheet(dto) as any)
  }

  const handleEditFreelancer = (f: any) => {
    setEditId(f.id)
    setForm({ name: f.name, email: f.email, password: '', contact: f.phoneNumber || '' })
  }

  return (
    <div>
      <h3>Admin Dashboard</h3>

      {error && <div style={{ color: '#b91c1c', marginBottom: 8 }}>{error}</div>}
      {info && <div style={{ color: '#065f46', marginBottom: 8 }}>{info}</div>}

      {/* Freelancer Management */}
      <div className="card" style={{ marginBottom: 16 }}>
        <h4>{editId ? 'Update Freelancer' : 'Create Freelancer'}</h4>
        <div><input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
        <div style={{ marginTop: 8 }}><input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
        <div style={{ marginTop: 8 }}><input type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} /></div>
        <div style={{ marginTop: 8 }}><input placeholder="Contact" value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} /></div>
        <div style={{ marginTop: 8 }}>
          <button onClick={handleCreateOrUpdate} disabled={loading}>{editId ? 'Save Changes' : 'Create'}</button>
          {editId && <button style={{ marginLeft: 8, background: '#6b7280' }} onClick={() => { setEditId(null); setForm({ name: '', email: '', password: '', contact: '' }) }}>Cancel</button>}
        </div>
      </div>

      {/* Freelancer List */}
      <div className="card" style={{ marginBottom: 16 }}>
        <h4>Freelancers</h4>
        {loading && !freelancers.length ? <div>Loading...</div> : (
          <table className="table">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Phone</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {freelancers.map(f => (
                <tr key={f.id}>
                  <td>{f.name}</td>
                  <td>{f.email}</td>
                  <td>{f.phoneNumber}</td>
                  <td>
                    <button onClick={() => handleEditFreelancer(f)}>Edit</button>
                    <button style={{ marginLeft: 8, background: '#b91c1c' }} onClick={() => dispatch(deleteFreelancer(f.id) as any)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Timesheets */}
      <div className="card">
        <h4>Submitted Timesheets</h4>
        {loading && !timesheets.length ? <div>Loading...</div> : (
          <table className="table" border={1} cellPadding={6} style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr>
                <th>Timesheet ID</th>
                <th>Freelancer</th>
                <th>Email</th>
                <th>Date</th>
                <th>Client</th>
                <th>Type</th>
                <th>Hours</th>
                <th>Comments</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
  {timesheets.length > 0 ? timesheets.map(ts =>
    ts.entries.map((entry, idx) => (
      <tr key={`${ts.timesheet_ID}-${idx}`}>
        {idx === 0 && (
          <>
            <td rowSpan={ts.entries.length}>{ts.timesheet_ID}</td>
            <td rowSpan={ts.entries.length}>{ts.freelancerName}</td>
            <td rowSpan={ts.entries.length}>{ts.freelancerEmail}</td>
            <td rowSpan={ts.entries.length}>{ts.date}</td>
            <td>{entry.clientName}</td>          
            <td>{entry.hourTypeName}</td>       
            <td>{entry.hoursWorked}</td>        
            <td rowSpan={ts.entries.length}>{ts.comments}</td>
            <td rowSpan={ts.entries.length}>{ts.status || 'Submitted'}</td>
            <td rowSpan={ts.entries.length}>
              {(!ts.status || ts.status === 'Submitted') && (
                <>
                  <button onClick={() => handleApproveReject(ts.timesheet_ID, 'Approve')}>Approve</button>
                  <button style={{ marginLeft: 8 }} onClick={() => handleApproveReject(ts.timesheet_ID, 'Reject')}>Reject</button>
                </>
              )}
            </td>
          </>
        )}
        {idx !== 0 && (
          <>
            <td>{entry.clientName}</td>
            <td>{entry.hourTypeName}</td>
            <td>{entry.hoursWorked}</td>
          </>
        )}
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan={9}>No submitted timesheets.</td>
    </tr>
  )}
</tbody>

          </table>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard
 


