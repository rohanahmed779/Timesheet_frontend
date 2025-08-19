/* eslint-disable @typescript-eslint/no-explicit-any */
// import { useEffect, useMemo, useState } from 'react'
// import { useAppDispatch, useAppSelector } from '../hooks'
// import { fetchTimesheets, postTimesheet, fetchMonthlySummary } from '../Thunks/FreelancerThunk'
// import type { TSdto } from '../models/index'
// import { format } from 'date-fns'
// /* eslint-disable @typescript-eslint/no-explicit-any */
// type EntryRow = { client_ID: number; hourType_ID: number; hoursWorked: number }

// export default function FreelancerDashboard(){
//   const dispatch = useAppDispatch()
//   const { timesheets, summary, loading, error, info } = useAppSelector(s=>s.freelancer)
//   const [entries, setEntries] = useState<EntryRow[]>([{ client_ID:1, hourType_ID:1, hoursWorked:0 }])
//   const [date, setDate] = useState(format(new Date(),'yyyy-MM-dd'))
//   const [comments, setComments] = useState('')
//   const [summaryYear, setSummaryYear] = useState(new Date().getFullYear())
//   const [summaryMonth, setSummaryMonth] = useState(new Date().getMonth()+1)

//   useEffect(()=>{ dispatch(fetchTimesheets() as any) }, [dispatch])

//   useEffect(()=>{ dispatch(fetchMonthlySummary(summaryYear, summaryMonth) as any) }, [dispatch, summaryYear, summaryMonth])

//   const total = useMemo(() => entries.reduce((s,e)=> s + Number(e.hoursWorked || 0), 0), [entries])

//   const handleAddEntry = () => setEntries(prev => [...prev, { client_ID:1, hourType_ID:1, hoursWorked:0 }])
//   const handleChangeEntry = (idx:number, key:keyof EntryRow, value:any) => {
//     setEntries(prev => prev.map((row,i) => i===idx ? { ...row, [key]: key==='hoursWorked' ? Number(value) : Number(value)} : row))
//   }
//   const handleRemoveEntry = (idx:number) => setEntries(prev => prev.filter((_,i)=>i!==idx))

//   const handleSubmit = async () =>{
//     const dto:TSdto = { date, total_Hours: total, comments, entries }
//     await dispatch(postTimesheet(dto) as any)
//     setEntries([{ client_ID:1, hourType_ID:1, hoursWorked:0 }])
//     setComments('')
//   }

//   return (
//     <div>
//       <h3>Freelancer Dashboard</h3>

//       <div className="row" style={{marginBottom:12}}>
//         {error && <div style={{color:'#b91c1c'}}>{error}</div>}
//         {info && <div style={{color:'#065f46'}}>{info}</div>}
//       </div>

//       <div className="row" style={{alignItems:'flex-start'}}>
//         <div className="card" style={{flex:1}}>
//           <h4>Create / Update Timesheet (by Date)</h4>
//           <div>
//             <label className="label">Date</label><br/>
//             <input className="input" type="date" value={date} onChange={e=>setDate(e.target.value)} />
//           </div>

//           <div style={{marginTop:8}}>
//             <label className="label">Entries</label>
//             {entries.map((en, idx) => (
//               <div key={idx} className="row" style={{marginTop:6}}>
//                 <input className="input" style={{maxWidth:130}} placeholder="Client ID" value={en.client_ID} onChange={e=>handleChangeEntry(idx,'client_ID', e.target.value)} />
//                 <input className="input" style={{maxWidth:130}} placeholder="HourType ID (1=Regular,2=Overtime)" value={en.hourType_ID} onChange={e=>handleChangeEntry(idx,'hourType_ID', e.target.value)} />
//                 <input className="input" style={{maxWidth:130}} placeholder="Hours" value={en.hoursWorked} onChange={e=>handleChangeEntry(idx,'hoursWorked', e.target.value)} />
//                 <button className="button" onClick={()=>handleRemoveEntry(idx)} style={{background:'#6b7280'}}>Remove</button>
//               </div>
//             ))}
//             <div style={{marginTop:8}}><button className="button" onClick={handleAddEntry}>Add Entry</button></div>
//           </div>

//           <div style={{marginTop:10}}>Total Hours: <strong>{total}</strong></div>
//           <div style={{marginTop:8}}>
//             <label className="label">Comments</label><br/>
//             <textarea className="input" rows={3} value={comments} onChange={e=>setComments(e.target.value)} />
//           </div>
//           <div style={{marginTop:8}}><button className="button" onClick={handleSubmit} disabled={loading}>Submit Timesheet</button></div>
//           <div className="label" style={{marginTop:6}}>If a timesheet for this date exists, backend appends entries; use Update on backend if needed.</div>
//         </div>

//         <div className="card" style={{flex:1}}>
//           <h4>Your Timesheets</h4>
//           {loading ? <div>Loading...</div> : (
//             <ul style={{paddingLeft:18}}>
//               {timesheets.map(ts => (
//                 <li key={ts.timesheet_ID}>
//                   <strong>{ts.date}</strong> — Total: {ts.total_Hours} — Entries: {ts.entries.length}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </div>

//       <div className="card" style={{marginTop:16}}>
//         <h4>Monthly Summary</h4>
//         <div className="row">
//           <input className="input" style={{maxWidth:120}} type="number" value={summaryYear} onChange={e=>setSummaryYear(Number(e.target.value))}/>
//           <input className="input" style={{maxWidth:120}} type="number" min={1} max={12} value={summaryMonth} onChange={e=>setSummaryMonth(Number(e.target.value))}/>
//           <button className="button" onClick={()=>dispatch(fetchMonthlySummary(summaryYear, summaryMonth) as any)} disabled={loading}>Refresh</button>
//         </div>
//         <div style={{marginTop:8}}>
//           {summary ? (
//             <div>
//               <div>Total Hours: <strong>{summary.totalHours}</strong></div>
//               <div>Regular Hours: <strong>{summary.totalRegularHours}</strong></div>
//               <div>Overtime Hours: <strong>{summary.totalOvertimeHours}</strong></div>
//             </div>
//           ) : <div className="label">No summary yet for the selected month.</div>}
//         </div>
//       </div>
//     </div>
//   )
// }


// import { useEffect, useMemo, useState } from 'react'
// import { useAppDispatch, useAppSelector } from '../hooks'
// import { fetchTimesheets, postTimesheet, fetchMonthlySummary } from '../Thunks/FreelancerThunk'
// import type { TSdto } from '../models/index'
// import { format } from 'date-fns'

// /* eslint-disable @typescript-eslint/no-explicit-any */
// type EntryRow = { client_ID: number; hourType_ID: number; hoursWorked: number }

// // Hard-coded client + hour types for dropdowns
// const clients = [
//   { id: 1, name: "Melior ITS" },
//   { id: 2, name: "Emumba" },
//   { id: 3, name: "JazzCash" },
//   { id: 4, name: "Array1" },
//   { id: 5, name: "Devsinc" },
//   { id: 6, name: "Netsol" }
// ]

// const hourTypes = [
//   { id: 1, name: "Regular" },
//   { id: 2, name: "Overtime" }
// ]

// export default function FreelancerDashboard() {
//   const dispatch = useAppDispatch()
//   const { timesheets, summary, loading, error, info } = useAppSelector(s => s.freelancer)

//   const [entries, setEntries] = useState<EntryRow[]>([{ client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//   const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'))
//   const [comments, setComments] = useState('')
//   const [summaryYear, setSummaryYear] = useState(new Date().getFullYear())
//   const [summaryMonth, setSummaryMonth] = useState(new Date().getMonth() + 1)

//   useEffect(() => { dispatch(fetchTimesheets() as any) }, [dispatch])
//   useEffect(() => { dispatch(fetchMonthlySummary(summaryYear, summaryMonth) as any) }, [dispatch, summaryYear, summaryMonth])

//   const total = useMemo(() => entries.reduce((s, e) => s + Number(e.hoursWorked || 0), 0), [entries])

//   const handleAddEntry = () => setEntries(prev => [...prev, { client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//   const handleChangeEntry = (idx: number, key: keyof EntryRow, value: any) => {
//     setEntries(prev =>
//       prev.map((row, i) =>
//         i === idx ? { ...row, [key]: key === 'hoursWorked' ? Number(value) : Number(value) } : row
//       )
//     )
//   }
//   const handleRemoveEntry = (idx: number) => setEntries(prev => prev.filter((_, i) => i !== idx))

//   const handleSubmit = async () => {
//     const dto: TSdto = { date, total_Hours: total, comments, entries }
//     await dispatch(postTimesheet(dto) as any)
//     setEntries([{ client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//     setComments('')
//   }

//   return (
//     <div>
//       <h3>Freelancer Dashboard</h3>

//       <div className="row" style={{ marginBottom: 12 }}>
//         {error && <div style={{ color: '#b91c1c' }}>{error}</div>}
//         {info && <div style={{ color: '#065f46' }}>{info}</div>}
//       </div>

//       <div className="row" style={{ alignItems: 'flex-start' }}>
//         <div className="card" style={{ flex: 1 }}>
//           <h4>Create / Update Timesheet (by Date)</h4>
//           <div>
//             <label className="label">Date</label><br />
//             <input className="input" type="date" value={date} onChange={e => setDate(e.target.value)} />
//           </div>

//           <div style={{ marginTop: 8 }}>
//             <label className="label">Entries</label>
//             {entries.map((en, idx) => (
//               <div key={idx} className="row" style={{ marginTop: 6 }}>
//                 {/* Dropdown for Clients */}
//                 <select
//                   className="input"
//                   style={{ maxWidth: 160 }}
//                   value={en.client_ID}
//                   onChange={e => handleChangeEntry(idx, 'client_ID', e.target.value)}
//                 >
//                   {clients.map(c => (
//                     <option key={c.id} value={c.id}>{c.name}</option>
//                   ))}
//                 </select>

//                 {/* Dropdown for Hour Type */}
//                 <select
//                   className="input"
//                   style={{ maxWidth: 160, marginLeft: 8 }}
//                   value={en.hourType_ID}
//                   onChange={e => handleChangeEntry(idx, 'hourType_ID', e.target.value)}
//                 >
//                   {hourTypes.map(ht => (
//                     <option key={ht.id} value={ht.id}>{ht.name}</option>
//                   ))}
//                 </select>

//                 <input
//                   className="input"
//                   style={{ maxWidth: 130, marginLeft: 8 }}
//                   type="number"
//                   min={0}
//                   placeholder="Hours"
//                   value={en.hoursWorked}
//                   onChange={e => handleChangeEntry(idx, 'hoursWorked', e.target.value)}
//                 />

//                 <button
//                   className="button"
//                   onClick={() => handleRemoveEntry(idx)}
//                   style={{ background: '#6b7280', marginLeft: 8 }}
//                 >
//                   Remove
//                 </button>
//               </div>
//             ))}
//             <div style={{ marginTop: 8 }}><button className="button" onClick={handleAddEntry}>Add Entry</button></div>
//           </div>

//           <div style={{ marginTop: 10 }}>Total Hours: <strong>{total}</strong></div>
//           <div style={{ marginTop: 8 }}>
//             <label className="label">Comments</label><br />
//             <textarea className="input" rows={3} value={comments} onChange={e => setComments(e.target.value)} />
//           </div>
//           <div style={{ marginTop: 8 }}>
//             <button className="button" onClick={handleSubmit} disabled={loading}>Submit Timesheet</button>
//           </div>
//           <div className="label" style={{ marginTop: 6 }}>
//             If a timesheet for this date exists, backend appends entries; use Update on backend if needed.
//           </div>
//         </div>

//         <div className="card" style={{ flex: 1 }}>
//           <h4>Your Timesheets</h4>
//           {loading ? <div>Loading...</div> : (
//             <ul style={{ paddingLeft: 18 }}>
//               {timesheets.map(ts => (
//                 <li key={ts.timesheet_ID}>
//                   <strong>{ts.date}</strong> — Total: {ts.total_Hours} — Entries: {ts.entries.length}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </div>

//       <div className="card" style={{ marginTop: 16 }}>
//         <h4>Monthly Summary</h4>
//         <div className="row">
//           <input className="input" style={{ maxWidth: 120 }} type="number" value={summaryYear} onChange={e => setSummaryYear(Number(e.target.value))} />
//           <input className="input" style={{ maxWidth: 120 }} type="number" min={1} max={12} value={summaryMonth} onChange={e => setSummaryMonth(Number(e.target.value))} />
//           <button className="button" onClick={() => dispatch(fetchMonthlySummary(summaryYear, summaryMonth) as any)} disabled={loading}>Refresh</button>
//         </div>
//         <div style={{ marginTop: 8 }}>
//           {summary ? (
//             <div>
//               <div>Total Hours: <strong>{summary.totalHours}</strong></div>
//               <div>Regular Hours: <strong>{summary.totalRegularHours}</strong></div>
//               <div>Overtime Hours: <strong>{summary.totalOvertimeHours}</strong></div>
//             </div>
//           ) : <div className="label">No summary yet for the selected mon
//           th.</div>}
//         </div>
//       </div>
//     </div>
//   )
// }



// import { useEffect, useState } from 'react'
// import { useAppDispatch, useAppSelector } from '../hooks'
// import { fetchTimesheets, postTimesheet } from '../Thunks/FreelancerThunk'
// import type { TSdto, TSentryDTO } from '../models/index'
// import { format } from 'date-fns'

// type EntryRow = TSentryDTO

// // Hard-coded client + hour types for dropdowns
// const clients = [
//   { id: 1, name: "Melior ITS" },
//   { id: 2, name: "Emumba" },
//   { id: 3, name: "JazzCash" },
//   { id: 4, name: "Array1" },
//   { id: 5, name: "Devsinc" },
//   { id: 6, name: "Netsol" }
// ]

// const hourTypes = [
//   { id: 1, name: "Regular" },
//   { id: 2, name: "Overtime" }
// ]

// export default function FreelancerDashboard() {
//   const dispatch = useAppDispatch()
//   const { timesheets, summary, loading, error, info } = useAppSelector(s => s.freelancer)

//   const [entries, setEntries] = useState<EntryRow[]>([{ client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//   const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'))
//   const [comments, setComments] = useState('')
//   const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1)
// const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())

//   const total = entries.reduce((sum, e) => sum + Number(e.hoursWorked || 0), 0)

//   const handleAddEntry = () => setEntries(prev => [...prev, { client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//   const handleChangeEntry = (idx: number, key: keyof EntryRow, value: any) => {
//     setEntries(prev =>
//       prev.map((row, i) => i === idx ? { ...row, [key]: Number(value) } : row)
//     )
//   }
//   const handleRemoveEntry = (idx: number) => setEntries(prev => prev.filter((_, i) => i !== idx))

//   const handleSubmit = async () => {
//     const dto: TSdto = { date, total_Hours: total, comments, entries }
//     await dispatch(postTimesheet(dto) as any)
//     setEntries([{ client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//     setComments('')
//   }

// useEffect(() => {
//   dispatch(fetchTimesheets(selectedYear, selectedMonth) as any)
// }, [dispatch, selectedYear, selectedMonth])
//   return (
//     <div>
//       <h3>Freelancer Dashboard</h3>

//       {error && <div style={{ color: '#b91c1c' }}>{error}</div>}
//       {info && <div style={{ color: '#065f46' }}>{info}</div>}

//       <div className="card" style={{ marginBottom: 16 }}>
//         <h4>Create / Update Timesheet</h4>
//         <div>
//           <label>Date</label><br />
//           <input type="date" value={date} onChange={e => setDate(e.target.value)} />
//         </div>

//         <div style={{ marginTop: 8 }}>
//           <label>Entries</label>
//           {entries.map((en, idx) => (
//             <div key={idx} style={{ display: 'flex', gap: 8, marginTop: 6 }}>
//               <select value={en.client_ID} onChange={e => handleChangeEntry(idx, 'client_ID', e.target.value)}>
//                 {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
//               </select>
//               <select value={en.hourType_ID} onChange={e => handleChangeEntry(idx, 'hourType_ID', e.target.value)}>
//                 {hourTypes.map(ht => <option key={ht.id} value={ht.id}>{ht.name}</option>)}
//               </select>
//               <input type="number" min={0} placeholder="Hours" value={en.hoursWorked}
//                 onChange={e => handleChangeEntry(idx, 'hoursWorked', e.target.value)} />
//               <button onClick={() => handleRemoveEntry(idx)}>Remove</button>
//             </div>
//           ))}
//           <button onClick={handleAddEntry} style={{ marginTop: 8 }}>Add Entry</button>
//         </div>

//         <div style={{ marginTop: 8 }}>Total Hours: <strong>{total}</strong></div>
//         <div style={{ marginTop: 8 }}>
//           <label>Comments</label><br />
//           <textarea rows={3} value={comments} onChange={e => setComments(e.target.value)} />
//         </div>
//         <button onClick={handleSubmit} disabled={loading} style={{ marginTop: 8 }}>Submit Timesheet</button>
//       </div>

//       <div className="card">
//         <h4>Your Timesheets</h4>
//         {loading ? <div>Loading...</div> : (
//           timesheets.length === 0 ? <div>No timesheets found.</div> : (
//             <table border={1} cellPadding={6} style={{ borderCollapse: 'collapse', width: '100%' }}>
//               <thead>
//                 <tr>
//                   <th>Date</th>
//                   <th>Freelancer</th>
//                   <th>Email</th>
//                   <th>Comments</th>
//                   <th>Entries</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {timesheets.map(ts => (
//                   <tr key={ts.timesheet_ID}>
//                     <td>{ts.date}</td>
//                     <td>{ts.freelancerName}</td>
//                     <td>{ts.freelancerEmail}</td>
//                     <td>{ts.comments}</td>
//                     <td>
//                       <table border={1} cellPadding={4} style={{ borderCollapse: 'collapse', width: '100%' }}>
//                         <thead>
//                           <tr>
//                             <th>Client</th>
//                             <th>Hour Type</th>
//                             <th>Hours Worked</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {ts.entries.map((e, idx) => (
//                             <tr key={idx}>
//                               <td>{e.client_Name}</td>
//                               <td>{e.hourType_Name}</td>
//                               <td>{e.hoursWorked}</td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </td>
//                   </tr>
//                 ))}
//                 <tr style={{ fontWeight: 'bold', background: '#f0f0f0' }}>
//                   <td colSpan={5}>
//                     Summary — Total Hours: {summary?.totalHours}, Total Clients: {summary?.TotalClients}, Total Entries: {summary?.TotalEntries}
//                   </td>
//                 </tr>
//               </tbody>
//             </table>
//           )
//         )}
//       </div>
//     </div>
//   )
// }

// import { useEffect, useState } from 'react'
// import { useAppDispatch, useAppSelector } from '../hooks'
// import { fetchTimesheets, postTimesheet } from '../Thunks/FreelancerThunk'
// import type { TSdto, TSentryDTO } from '../models/index'
// import { format } from 'date-fns'

// type EntryRow = TSentryDTO

// const clients = [
//   { id: 1, name: "Melior ITS" },
//   { id: 2, name: "Emumba" },
//   { id: 3, name: "JazzCash" },
//   { id: 4, name: "Array1" },
//   { id: 5, name: "Devsinc" },
//   { id: 6, name: "Netsol" }
// ]

// const hourTypes = [
//   { id: 1, name: "Regular" },
//   { id: 2, name: "Overtime" }
// ]

// export default function FreelancerDashboard() {
//   const dispatch = useAppDispatch()
//   const { timesheets, summary, loading, error, info } = useAppSelector(s => s.freelancer)

//   const [entries, setEntries] = useState<EntryRow[]>([{ client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//   const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'))
//   const [comments, setComments] = useState('')
//   const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1)
//   const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())

//   const total = entries.reduce((sum, e) => sum + Number(e.hoursWorked || 0), 0)

//   // Reset entries when date changes
//   useEffect(() => {
//     setEntries([{ client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//     setComments('')
//   }, [date])

//   // Fetch timesheets for selected month/year
//   useEffect(() => {
//     dispatch(fetchTimesheets(selectedYear, selectedMonth) as any)
//   }, [dispatch, selectedYear, selectedMonth])

//   const handleAddEntry = () => setEntries(prev => [...prev, { client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//   const handleChangeEntry = (idx: number, key: keyof EntryRow, value: any) => {
//     setEntries(prev =>
//       prev.map((row, i) => i === idx ? { ...row, [key]: key === 'hoursWorked' ? Number(value) : Number(value) } : row)
//     )
//   }
//   const handleRemoveEntry = (idx: number) => setEntries(prev => prev.filter((_, i) => i !== idx))

//   const handleSubmit = async () => {
//     const dto: TSdto = { date, total_Hours: total, comments, entries }
//     await dispatch(postTimesheet(dto) as any)
//   }

//   return (
//     <div>
//       <h3>Freelancer Dashboard</h3>

//       {error && <div style={{ color: '#b91c1c' }}>{error}</div>}
//       {info && <div style={{ color: '#065f46' }}>{info}</div>}

//       <div className="card" style={{ marginBottom: 16 }}>
//         <h4>Create Timesheet</h4>
//         <div>
//           <label>Date</label><br />
//           <input type="date" value={date} onChange={e => setDate(e.target.value)} />
//         </div>

//         <div style={{ marginTop: 8 }}>
//           <label>Entries</label>
//           {entries.map((en, idx) => (
//             <div key={idx} style={{ display: 'flex', gap: 8, marginTop: 6 }}>
//               <select value={en.client_ID} onChange={e => handleChangeEntry(idx, 'client_ID', e.target.value)}>
//                 {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
//               </select>
//               <select value={en.hourType_ID} onChange={e => handleChangeEntry(idx, 'hourType_ID', e.target.value)}>
//                 {hourTypes.map(ht => <option key={ht.id} value={ht.id}>{ht.name}</option>)}
//               </select>
//               <input type="number" min={0} placeholder="Hours" value={en.hoursWorked}
//                 onChange={e => handleChangeEntry(idx, 'hoursWorked', e.target.value)} />
//               <button onClick={() => handleRemoveEntry(idx)}>Remove</button>
//             </div>
//           ))}
//           <button onClick={handleAddEntry} style={{ marginTop: 8 }}>Add Entry</button>
//         </div>

//         <div style={{ marginTop: 8 }}>Total Hours: <strong>{total}</strong></div>
//         <div style={{ marginTop: 8 }}>
//           <label>Comments</label><br />
//           <textarea rows={3} value={comments} onChange={e => setComments(e.target.value)} />
//         </div>
//         <button onClick={handleSubmit} disabled={loading} style={{ marginTop: 8 }}>Add Timesheet</button>
//       </div>

//       <div className="card">
//         <h4>Your Timesheets</h4>

//         {/* Month/Year selectors */}
//         <div style={{ marginBottom: 8 }}>
//           <label>Month: </label>
//           <select value={selectedMonth} onChange={e => setSelectedMonth(Number(e.target.value))}>
//             {Array.from({ length: 12 }, (_, i) => i + 1).map(m => <option key={m} value={m}>{m}</option>)}
//           </select>
//           <label style={{ marginLeft: 8 }}>Year: </label>
//           <select value={selectedYear} onChange={e => setSelectedYear(Number(e.target.value))}>
//             {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i).map(y => <option key={y} value={y}>{y}</option>)}
//           </select>
//         </div>

//         {loading ? <div>Loading...</div> : (
//           timesheets.length === 0 ? <div>No timesheets found.</div> : (
//             <table border={1} cellPadding={6} style={{ borderCollapse: 'collapse', width: '100%' }}>
//               <thead>
//                 <tr>
//                   <th>Name</th>
//                   <th>Email</th>
//                   <th>Date</th>
//                   <th>Client</th>
//                   <th>Type of Hour</th>
//                   <th>Hours Worked</th>
//                   <th>Comments</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {timesheets.map(ts => ts.entries.map((e, idx) => (
//                   <tr key={`${ts.timesheet_ID}-${idx}`}>
//                     {idx === 0 && <>
//                       <td rowSpan={ts.entries.length}>{ts.freelancerName}</td>
//                       <td rowSpan={ts.entries.length}>{ts.freelancerEmail}</td>
//                       <td rowSpan={ts.entries.length}>{ts.date}</td>
//                       <td>{e.client_Name}</td>
//                       <td>{e.hourType_Name}</td>
//                       <td>{e.hoursWorked}</td>
//                       <td rowSpan={ts.entries.length}>{ts.comments}</td>
//                     </>}
//                     {idx !== 0 && <>
//                       <td>{e.client_Name}</td>
//                       <td>{e.hourType_Name}</td>
//                       <td>{e.hoursWorked}</td>
//                     </>}
//                   </tr>
//                 )))}
//                 <tr style={{ fontWeight: 'bold', background: '#f0f0f0' }}>
//                   <td colSpan={6}>
//                     Total Hours: {summary?.totalHours} | Regular Hours: {summary?.totalRegularHours} | Overtime Hours: {summary?.totalOvertimeHours}
//                   </td>
//                 </tr>
//               </tbody>
//             </table>
//           )
//         )}
//       </div>
//     </div>
//   )
// }


// import { useEffect, useState } from 'react'
// import { useAppDispatch, useAppSelector } from '../hooks'
// import { fetchTimesheets, postTimesheet } from '../Thunks/FreelancerThunk'
// import type { TSdto, TSentryDTO } from '../models/index'
// import { format } from 'date-fns'

// type EntryRow = TSentryDTO

// const clients = [
//   { id: 1, name: "Melior ITS" },
//   { id: 2, name: "Emumba" },
//   { id: 3, name: "JazzCash" },
//   { id: 4, name: "Array1" },
//   { id: 5, name: "Devsinc" },
//   { id: 6, name: "Netsol" }
// ]

// const hourTypes = [
//   { id: 1, name: "Regular" },
//   { id: 2, name: "Overtime" }
// ]

// export default function FreelancerDashboard() {
//   const dispatch = useAppDispatch()
//   const { timesheets, summary, loading, error, info } = useAppSelector(s => s.freelancer)

//   const [entries, setEntries] = useState<EntryRow[]>([{ client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//   const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'))
//   const [comments, setComments] = useState('')
//   const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1)
//   const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())

//   const total = entries.reduce((sum, e) => sum + Number(e.hoursWorked || 0), 0)

//   useEffect(() => {
//     setEntries([{ client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//     setComments('')
//   }, [date])

//   useEffect(() => {
//     dispatch(fetchTimesheets(selectedYear, selectedMonth) as any)
//   }, [dispatch, selectedYear, selectedMonth])

//   const handleAddEntry = () => setEntries(prev => [...prev, { client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//   const handleChangeEntry = (idx: number, key: keyof EntryRow, value: any) => {
//     setEntries(prev =>
//       prev.map((row, i) => i === idx ? { ...row, [key]: key === 'hoursWorked' ? Number(value) : Number(value) } : row)
//     )
//   }
//   const handleRemoveEntry = (idx: number) => setEntries(prev => prev.filter((_, i) => i !== idx))

//   const handleSubmit = async () => {
//     const dto: TSdto = { date, total_Hours: total, comments, entries }
//     await dispatch(postTimesheet(dto) as any)
//   }

//   return (
//     <div>
//       <h3>Freelancer Dashboard</h3>

//       {error && <div style={{ color: '#b91c1c' }}>{error}</div>}
//       {info && <div style={{ color: '#065f46' }}>{info}</div>}

//       <div className="card" style={{ marginBottom: 16 }}>
//         <h4>Create Timesheet</h4>
//         <div>
//           <label>Date</label><br />
//           <input type="date" value={date} onChange={e => setDate(e.target.value)} />
//         </div>

//         <div style={{ marginTop: 8 }}>
//           <label>Entries</label>
//           {entries.map((en, idx) => (
//             <div key={idx} style={{ display: 'flex', gap: 8, marginTop: 6 }}>
//               <select value={en.client_ID} onChange={e => handleChangeEntry(idx, 'client_ID', e.target.value)}>
//                 {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
//               </select>
//               <select value={en.hourType_ID} onChange={e => handleChangeEntry(idx, 'hourType_ID', e.target.value)}>
//                 {hourTypes.map(ht => <option key={ht.id} value={ht.id}>{ht.name}</option>)}
//               </select>
//               <input type="number" min={0} placeholder="Hours" value={en.hoursWorked}
//                 onChange={e => handleChangeEntry(idx, 'hoursWorked', e.target.value)} />
//               <button onClick={() => handleRemoveEntry(idx)}>Remove</button>
//             </div>
//           ))}
//           <button onClick={handleAddEntry} style={{ marginTop: 8 }}>Add Entry</button>
//         </div>

//         <div style={{ marginTop: 8 }}>Total Hours: <strong>{total}</strong></div>
//         <div style={{ marginTop: 8 }}>
//           <label>Comments</label><br />
//           <textarea rows={3} value={comments} onChange={e => setComments(e.target.value)} />
//         </div>
//         <button onClick={handleSubmit} disabled={loading} style={{ marginTop: 8 }}>Add Timesheet</button>
//       </div>

//       <div className="card">
//         <h4>Your Timesheets</h4>

//         {/* Month/Year selectors */}
//         <div style={{ marginBottom: 8 }}>
//           <label>Month: </label>
//           <select value={selectedMonth} onChange={e => setSelectedMonth(Number(e.target.value))}>
//             {Array.from({ length: 12 }, (_, i) => i + 1).map(m => <option key={m} value={m}>{m}</option>)}
//           </select>
//           <label style={{ marginLeft: 8 }}>Year: </label>
//           <select value={selectedYear} onChange={e => setSelectedYear(Number(e.target.value))}>
//             {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i).map(y => <option key={y} value={y}>{y}</option>)}
//           </select>
//         </div>

//         {loading ? <div>Loading...</div> : (
//           timesheets.length === 0 ? <div>No timesheets found.</div> : (
//             <table border={1} cellPadding={6} style={{ borderCollapse: 'collapse', width: '100%' }}>
//               <thead>
//                 <tr>
//                   <th>Name</th>
//                   <th>Email</th>
//                   <th>Date</th>
//                   <th>Client</th>
//                   <th>Type of Hour</th>
//                   <th>Hours Worked</th>
//                   <th>Comments</th>
//                 </tr>
//               </thead>
//               <tbody>
// {timesheets.map(ts => ts.entries.map((e, idx) => (
//   <tr key={`${ts.timesheet_ID}-${idx}`}>
//     {idx === 0 && <>
//       <td rowSpan={ts.entries.length}>{ts.freelancerName}</td>
//       <td rowSpan={ts.entries.length}>{ts.freelancerEmail}</td>
//       <td rowSpan={ts.entries.length}>{ts.date}</td>
//       <td>{e.client_Name}</td>
//       <td>{e.hourType_Name}</td>
//       <td>{e.hoursWorked}</td>
//       <td rowSpan={ts.entries.length}>{ts.comments}</td>
//     </>}
//     {idx !== 0 && <>
//       <td>{e.client_Name}</td>
//       <td>{e.hourType_Name}</td>
//       <td>{e.hoursWorked}</td>
//     </>}
//   </tr>
// )))}




//                 <tr style={{ fontWeight: 'bold', background: '#f0f0f0' }}>
//                   <td colSpan={6}>
//                     Total Hours: {summary?.totalHours} | Regular Hours: {summary?.totalRegularHours} | Overtime Hours: {summary?.totalOvertimeHours}
//                   </td>
//                 </tr>
//               </tbody>
//             </table>
//           )
//         )}
//       </div>
//     </div>
//   )
// }


// import { useEffect, useState } from 'react'
// import { useAppDispatch, useAppSelector } from '../hooks'
// import { fetchTimesheets, postTimesheet , updateTimesheet} from '../Thunks/FreelancerThunk'
// import type { TSdto, TSentryDTO, TSFullDTO } from '../models/index'
// import { format } from 'date-fns'

// type EntryRow = TSentryDTO

// const clients = [
//   { id: 1, name: "Melior ITS" },
//   { id: 2, name: "Emumba" },
//   { id: 3, name: "JazzCash" },
//   { id: 4, name: "Array1" },
//   { id: 5, name: "Devsinc" },
//   { id: 6, name: "Netsol" }
// ]

// const hourTypes = [
//   { id: 1, name: "Regular" },
//   { id: 2, name: "Overtime" }
// ]

// export default function FreelancerDashboard() {
//   const dispatch = useAppDispatch()
//   const { timesheets, summary, loading, error, info } = useAppSelector(s => s.freelancer)

//   const [entries, setEntries] = useState<EntryRow[]>([{ client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//   const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'))
//   const [comments, setComments] = useState('')
//   const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1)
//   const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())
//   const [editingDate, setEditingDate] = useState<string | null>(null) // date of timesheet being edited

//   const total = entries.reduce((sum, e) => sum + Number(e.hoursWorked || 0), 0)

//   useEffect(() => {
//     setEntries([{ client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//     setComments('')
//   }, [date])


//   useEffect(() => {
//   if (!Array.isArray(timesheets)) return

//   const existingSheet = timesheets.find(ts => ts.date === date)
//   if (existingSheet) {
//     setEntries(existingSheet.entries.map(e => ({
//       client_ID: e.client_ID ?? 1,
//       hourType_ID: e.hourType_ID ?? 1,
//       hoursWorked: e.hoursWorked
//     })))
//     setComments(existingSheet.comments ?? '')
//     setEditingDate(existingSheet.date)
//   } else {
//     setEntries([{ client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//     setComments('')
//     setEditingDate(null)
//   }
// }, [date, timesheets])


//   useEffect(() => {
//     dispatch(fetchTimesheets(selectedYear, selectedMonth) as any)
//   }, [dispatch, selectedYear, selectedMonth])

//   const handleAddEntry = () => setEntries(prev => [...prev, { client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//   const handleChangeEntry = (idx: number, key: keyof EntryRow, value: any) => {
//     setEntries(prev =>
//       prev.map((row, i) => i === idx ? { ...row, [key]: Number(value) } : row)
//     )
//   }
//   const handleRemoveEntry = (idx: number) => setEntries(prev => prev.filter((_, i) => i !== idx))

//   const handleEdit = (ts: TSFullDTO) => {
//   setDate(ts.date)
//   setComments(ts.comments ?? '')
//   setEntries(ts.entries.map(e => ({
//     client_ID: e.client_ID ?? 1,
//     hourType_ID: e.hourType_ID ?? 1,
//     hoursWorked: e.hoursWorked
//   })))
//   setEditingDate(ts.date)
// }

//   const handleSubmit = async () => {
//   const dto: TSdto = { date, total_Hours: total, comments, entries }
//   if (editingDate) {
//     await dispatch(updateTimesheet(dto) as any)
//   } else {
//     // Create new timesheet
//     await dispatch(postTimesheet(dto) as any)
//   }
// }

//  return (
//     <div>
//       <h3>Freelancer Dashboard</h3>

//       {error && <div style={{ color: '#b91c1c' }}>{error}</div>}
//       {info && <div style={{ color: '#065f46' }}>{info}</div>}

//       {/* Create / Update Timesheet Form */}
//       <div className="card" style={{ marginBottom: 16 }}>
//         <h4>{editingDate ? 'Update Timesheet' : 'Create Timesheet'}</h4>
//         <div>
//           <label>Date</label><br />
//           <input type="date" value={date} onChange={e => setDate(e.target.value)} />
//         </div>

//         <div style={{ marginTop: 8 }}>
//           {editingDate ? (
//             <strong>Editing timesheet for {editingDate}</strong>
//           ) : (
//             <strong>New Timesheet</strong>
//           )}
//         </div>

//         <div style={{ marginTop: 8 }}>
//           <label>Entries</label>
//           {entries.map((en, idx) => (
//             <div key={idx} style={{ display: 'flex', gap: 8, marginTop: 6 }}>
//               <select value={en.client_ID} onChange={e => handleChangeEntry(idx, 'client_ID', Number(e.target.value))}>
//                 {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
//               </select>
//               <select value={en.hourType_ID} onChange={e => handleChangeEntry(idx, 'hourType_ID', Number(e.target.value))}>
//                 {hourTypes.map(ht => <option key={ht.id} value={ht.id}>{ht.name}</option>)}
//               </select>
//               <input type="number" min={0} placeholder="Hours" value={en.hoursWorked}
//                 onChange={e => handleChangeEntry(idx, 'hoursWorked', e.target.value)} />
//               <button onClick={() => handleRemoveEntry(idx)}>Remove</button>
//             </div>
//           ))}
//           <button onClick={handleAddEntry} style={{ marginTop: 8 }}>Add Entry</button>
//         </div>

//         <div style={{ marginTop: 8 }}>Total Hours: <strong>{total}</strong></div>
//         <div style={{ marginTop: 8 }}>
//           <label>Comments</label><br />
//           <textarea rows={3} value={comments} onChange={e => setComments(e.target.value)} />
//         </div>
//         <button onClick={handleSubmit} disabled={loading} style={{ marginTop: 8 }}>
//           {editingDate ? 'Update Timesheet' : 'Add Timesheet'}
//         </button>
//       </div>

//       {/* Display Timesheets */}
//       <div className="card">
//         <h4>Your Timesheets</h4>

//         <div style={{ marginBottom: 8 }}>
//           <label>Month: </label>
//           <select value={selectedMonth} onChange={e => setSelectedMonth(Number(e.target.value))}>
//             {Array.from({ length: 12 }, (_, i) => i + 1).map(m => <option key={m} value={m}>{m}</option>)}
//           </select>
//           <label style={{ marginLeft: 8 }}>Year: </label>
//           <select value={selectedYear} onChange={e => setSelectedYear(Number(e.target.value))}>
//             {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i).map(y => <option key={y} value={y}>{y}</option>)}
//           </select>
//         </div>

//         {loading ? <div>Loading...</div> : (
//           <table border={1} cellPadding={6} style={{ borderCollapse: 'collapse', width: '100%' }}>
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Email</th>
//                 <th>Date</th>
//                 <th>Client</th>
//                 <th>Type of Hour</th>
//                 <th>Hours Worked</th>
//                 <th>Comments</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {Array.isArray(timesheets) && timesheets.length > 0 ? (
//                 timesheets.map(ts =>
//                   ts.entries.map((e, idx) => (
//                     <tr key={`${ts.date}-${idx}`}>
//                       {idx === 0 && (
//                         <>
//                           <td rowSpan={ts.entries.length}>{ts.freelancerName}</td>
//                           <td rowSpan={ts.entries.length}>{ts.freelancerEmail}</td>
//                           <td rowSpan={ts.entries.length}>{ts.date}</td>
//                           <td>{e.clientName}</td>
//                           <td>{e.hourTypeName}</td>
//                           <td>{e.hoursWorked}</td>
//                           <td rowSpan={ts.entries.length}>{ts.comments}</td>
//                           <td rowSpan={ts.entries.length}>
//                             <button onClick={() => handleEdit(ts)}>Edit</button>
//                           </td>
//                         </>
//                       )}
//                       {idx !== 0 && (
//                         <>
//                           <td>{e.clientName}</td>
//                           <td>{e.hourTypeName}</td>
//                           <td>{e.hoursWorked}</td>
//                         </>
//                       )}
//                     </tr>
//                   ))
//                 )
//               ) : (
//                 <tr>
//                   <td colSpan={8}>No timesheets available</td>
//                 </tr>
//               )}

//               {summary && (
//                 <tr style={{ fontWeight: 'bold', background: '#f0f0f0' }}>
//                   <td colSpan={8}>
//                     Total Hours Worked: {summary.totalHours} | Regular Hours: {summary.totalRegularHours} | Overtime Hours: {summary.totalOvertimeHours}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   )
// }


// import { useEffect, useState } from 'react'
// import { useAppDispatch, useAppSelector } from '../hooks'
// import { fetchTimesheets, postTimesheet, updateTimesheet } from '../Thunks/FreelancerThunk'
// import type { TSdto, TSentryDTO } from '../models/index'
// import { format } from 'date-fns'

// type EntryRow = TSentryDTO

// const clients = [
//   { id: 1, name: "Melior ITS" },
//   { id: 2, name: "Emumba" },
//   { id: 3, name: "JazzCash" },
//   { id: 4, name: "Array1" },
//   { id: 5, name: "Devsinc" },
//   { id: 6, name: "Netsol" }
// ]

// const hourTypes = [
//   { id: 1, name: "Regular" },
//   { id: 2, name: "Overtime" }
// ]

// export default function FreelancerDashboard() {
//   const dispatch = useAppDispatch()
//   const { timesheets, summary, loading, error, info } = useAppSelector(s => s.freelancer)

//   const [entries, setEntries] = useState<EntryRow[]>([{ client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//   const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'))
//   const [comments, setComments] = useState('')
//   const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1)
//   const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())
//   const [editingDate, setEditingDate] = useState<string | null>(null) // editing mode

//   const total = entries.reduce((sum, e) => sum + Number(e.hoursWorked || 0), 0)

//   // Load timesheets for selected month/year
//   useEffect(() => {
//     dispatch(fetchTimesheets(selectedYear, selectedMonth) as any)
//   }, [dispatch, selectedYear, selectedMonth])

//   // Reset form when date changes
//   useEffect(() => {
//     if (!Array.isArray(timesheets)) return

//     const existingSheet = timesheets.find(ts => ts.date === date)
//     if (existingSheet) {
//       setEntries(existingSheet.entries.map(e => ({
//         client_ID: e.client_ID ?? 1,
//         hourType_ID: e.hourType_ID ?? 1,
//         hoursWorked: e.hoursWorked
//       })))
//       setComments(existingSheet.comments ?? '')
//       setEditingDate(existingSheet.date)
//     } else {
//       setEntries([{ client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//       setComments('')
//       setEditingDate(null)
//     }
//   }, [date, timesheets])

//   const handleAddEntry = () => setEntries(prev => [...prev, { client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
//   const handleChangeEntry = (idx: number, key: keyof EntryRow, value: any) => {
//     setEntries(prev =>
//       prev.map((row, i) => i === idx ? { ...row, [key]: Number(value) } : row)
//     )
//   }
//   const handleRemoveEntry = (idx: number) => setEntries(prev => prev.filter((_, i) => i !== idx))

//   const handleSubmit = async () => {
//     const dto: TSdto = { date, total_Hours: total, comments, entries }
//     if (editingDate) {
//       await dispatch(updateTimesheet(dto) as any)
//     } else {
//       await dispatch(postTimesheet(dto) as any)
//     }
//   }

//   const handleEdit = (ts: any) => {
//     setDate(ts.date)
//     // editingDate will be set automatically in useEffect
//   }

//   return (
//     <div>
//       <h3>Freelancer Dashboard</h3>

//       {error && <div style={{ color: '#b91c1c' }}>{error}</div>}
//       {info && <div style={{ color: '#065f46' }}>{info}</div>}

//       {/* Create / Update Timesheet Form */}
//       <div className="card" style={{ marginBottom: 16 }}>
//         <h4>{editingDate ? 'Update Timesheet' : 'Create Timesheet'}</h4>

//         <div>
//           <label>Date</label><br />
//           <input type="date" value={date} onChange={e => setDate(e.target.value)} />
//         </div>

//         <div style={{ marginTop: 8 }}>
//           {editingDate ? (
//             <strong>Editing timesheet for {editingDate}</strong>
//           ) : (
//             <strong>New Timesheet</strong>
//           )}
//         </div>

//         <div style={{ marginTop: 8 }}>
//           <label>Entries</label>
//           {entries.map((en, idx) => (
//             <div key={idx} style={{ display: 'flex', gap: 8, marginTop: 6 }}>
//               <select value={en.client_ID} onChange={e => handleChangeEntry(idx, 'client_ID', e.target.value)}>
//                 {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
//               </select>
//               <select value={en.hourType_ID} onChange={e => handleChangeEntry(idx, 'hourType_ID', e.target.value)}>
//                 {hourTypes.map(ht => <option key={ht.id} value={ht.id}>{ht.name}</option>)}
//               </select>
//               <input type="number" min={0} placeholder="Hours" value={en.hoursWorked}
//                 onChange={e => handleChangeEntry(idx, 'hoursWorked', e.target.value)} />
//               <button onClick={() => handleRemoveEntry(idx)}>Remove</button>
//             </div>
//           ))}
//           <button onClick={handleAddEntry} style={{ marginTop: 8 }}>Add Entry</button>
//         </div>

//         <div style={{ marginTop: 8 }}>Total Hours: <strong>{total}</strong></div>
//         <div style={{ marginTop: 8 }}>
//           <label>Comments</label><br />
//           <textarea rows={3} value={comments} onChange={e => setComments(e.target.value)} />
//         </div>
//         <button onClick={handleSubmit} disabled={loading} style={{ marginTop: 8 }}>
//           {editingDate ? 'Update Timesheet' : 'Add Timesheet'}
//         </button>
//       </div>

//       {/* Display Timesheets */}
//       <div className="card">
//         <h4>Your Timesheets</h4>

//         <div style={{ marginBottom: 8 }}>
//           <label>Month: </label>
//           <select value={selectedMonth} onChange={e => setSelectedMonth(Number(e.target.value))}>
//             {Array.from({ length: 12 }, (_, i) => i + 1).map(m => <option key={m} value={m}>{m}</option>)}
//           </select>
//           <label style={{ marginLeft: 8 }}>Year: </label>
//           <select value={selectedYear} onChange={e => setSelectedYear(Number(e.target.value))}>
//             {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i).map(y => <option key={y} value={y}>{y}</option>)}
//           </select>
//         </div>

//         {loading ? <div>Loading...</div> : (
//           <table border={1} cellPadding={6} style={{ borderCollapse: 'collapse', width: '100%' }}>
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Email</th>
//                 <th>Date</th>
//                 <th>Client</th>
//                 <th>Type of Hour</th>
//                 <th>Hours Worked</th>
//                 <th>Comments</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {Array.isArray(timesheets) && timesheets.length > 0 ? (
//                 timesheets.map(ts =>
//                   ts.entries.map((e, idx) => (
//                     <tr key={`${ts.date}-${idx}`}>
//                       {idx === 0 && (
//                         <>
//                           <td rowSpan={ts.entries.length}>{ts.freelancerName}</td>
//                           <td rowSpan={ts.entries.length}>{ts.freelancerEmail}</td>
//                           <td rowSpan={ts.entries.length}>{ts.date}</td>
//                           <td>{e.clientName}</td>
//                           <td>{e.hourTypeName}</td>
//                           <td>{e.hoursWorked}</td>
//                           <td rowSpan={ts.entries.length}>{ts.comments}</td>
//                           <td rowSpan={ts.entries.length}>
//                             <button onClick={() => handleEdit(ts)}>Edit</button>
//                           </td>
//                         </>
//                       )}
//                       {idx !== 0 && (
//                         <>
//                           <td>{e.clientName}</td>
//                           <td>{e.hourTypeName}</td>
//                           <td>{e.hoursWorked}</td>
//                         </>
//                       )}
//                     </tr>
//                   ))
//                 )
//               ) : (
//                 <tr>
//                   <td colSpan={8}>No timesheets available</td>
//                 </tr>
//               )}

//               {summary && (
//                 <tr style={{ fontWeight: 'bold', background: '#f0f0f0' }}>
//                   <td colSpan={8}>
//                     Total Hours Worked: {summary.totalHours} | Regular Hours: {summary.totalRegularHours} | Overtime Hours: {summary.totalOvertimeHours}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   )
// }



import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../hooks'
import { fetchTimesheets, postTimesheet, updateTimesheet, submitMonthlyTimesheet } from '../Thunks/FreelancerThunk'
import type { TSdto, TSentryDTO, TSFullDTO } from '../models/index'
import { format } from 'date-fns'

type EntryRow = TSentryDTO

const clients = [
  { id: 1, name: "Melior ITS" },
  { id: 2, name: "Emumba" },
  { id: 3, name: "JazzCash" },
  { id: 4, name: "Array1" },
  { id: 5, name: "Devsinc" },
  { id: 6, name: "Netsol" }
]

const hourTypes = [
  { id: 1, name: "Regular" },
  { id: 2, name: "Overtime" }
]

export default function FreelancerDashboard() {
  const dispatch = useAppDispatch()
  const { timesheets, summary, loading, error, info } = useAppSelector(s => s.freelancer)

  const [entries, setEntries] = useState<EntryRow[]>([{ client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [comments, setComments] = useState('')
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1)
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())
  const [editingDate, setEditingDate] = useState<string | null>(null)
  const [currentSheetstatus, setCurrentSheetstatus] = useState<string>('Draft') // Draft | Submitted | Approved | Rejected

  const total = entries.reduce((sum, e) => sum + Number(e.hoursWorked || 0), 0)

  useEffect(() => {
    dispatch(fetchTimesheets(selectedYear, selectedMonth) as any)
  }, [dispatch, selectedYear, selectedMonth])

  useEffect(() => {
    if (!Array.isArray(timesheets)) return

    const existingSheet = timesheets.find(ts => ts.date === date) as TSFullDTO | undefined
    if (existingSheet) {
      setEntries(existingSheet.entries.map(e => ({
        client_ID: e.client_ID ?? 1,
        hourType_ID: e.hourType_ID ?? 1,
        hoursWorked: e.hoursWorked
      })))
      setComments(existingSheet.comments ?? '')
      setEditingDate(existingSheet.date)
      setCurrentSheetstatus(existingSheet.status || 'Draft')
    } else {
      setEntries([{ client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
      setComments('')
      setEditingDate(null)
      setCurrentSheetstatus('Draft')
    }
  }, [date, timesheets])

  const handleAddEntry = () => setEntries(prev => [...prev, { client_ID: 1, hourType_ID: 1, hoursWorked: 0 }])
  const handleChangeEntry = (idx: number, key: keyof EntryRow, value: any) => {
    setEntries(prev =>
      prev.map((row, i) => i === idx ? { ...row, [key]: Number(value) } : row)
    )
  }
 const handleRemoveEntry = (idx: number) => setEntries(prev => prev.filter((_, i) => i !== idx))

  const handleSubmit = async () => {
    const dto: TSdto = { date, total_Hours: total, comments, entries }
    if (editingDate && currentSheetstatus !== 'Submitted' && currentSheetstatus !== 'Approve') {
      await dispatch(updateTimesheet(dto) as any)
    } else if (currentSheetstatus === 'Draft' || currentSheetstatus === 'Reject') {
      await dispatch(postTimesheet(dto) as any)
    }
  }

  const handleEdit = (ts: any) => setDate(ts.date)

  const handleSubmitForApproval = async () => {
    await dispatch(submitMonthlyTimesheet(selectedYear, selectedMonth) as any)
  }

  const isReadOnly = currentSheetstatus === 'Submitted' || currentSheetstatus === 'Approve'

  return (
    <div>
      <h3>Freelancer Dashboard</h3>

      {error && <div style={{ color: '#b91c1c' }}>{error}</div>}
      {info && <div style={{ color: '#065f46' }}>{info}</div>}

      {/* Timesheet Form */}
      <div className="card" style={{ marginBottom: 16 }}>
        <h4>{editingDate ? 'Update Timesheet' : 'Create Timesheet'}</h4>

        <div>
          <label>Date</label><br />
          <input type="date" value={date} onChange={e => setDate(e.target.value)} disabled={isReadOnly} />
        </div>

        <div style={{ marginTop: 8 }}>
          <strong>status: {currentSheetstatus}</strong>
        </div>

        <div style={{ marginTop: 8 }}>
          <label>Entries</label>
          {entries.map((en, idx) => (
            <div key={idx} style={{ display: 'flex', gap: 8, marginTop: 6 }}>
              <select value={en.client_ID} onChange={e => handleChangeEntry(idx, 'client_ID', e.target.value)} disabled={isReadOnly}>
                {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <select value={en.hourType_ID} onChange={e => handleChangeEntry(idx, 'hourType_ID', e.target.value)} disabled={isReadOnly}>
                {hourTypes.map(ht => <option key={ht.id} value={ht.id}>{ht.name}</option>)}
              </select>
              <input type="number" min={0} placeholder="Hours" value={en.hoursWorked}
                onChange={e => handleChangeEntry(idx, 'hoursWorked', e.target.value)} disabled={isReadOnly} />
              {<button onClick={() => handleRemoveEntry(idx)} disabled={isReadOnly}>Remove</button>}
            </div>
          ))}
          {!isReadOnly && <button onClick={handleAddEntry} style={{ marginTop: 8 }}>Add Entry</button>}
        </div>

        <div style={{ marginTop: 8 }}>Total Hours: <strong>{total}</strong></div>
        <div style={{ marginTop: 8 }}>
          <label>Comments</label><br />
          <textarea rows={3} value={comments} onChange={e => setComments(e.target.value)} disabled={isReadOnly} />
        </div>

        {!isReadOnly && (
          <button onClick={handleSubmit} disabled={loading} style={{ marginTop: 8 }}>
            {editingDate ? 'Update Timesheet' : 'Add Timesheet'}
          </button>
        )}

        {currentSheetstatus === 'Draft' || currentSheetstatus === 'Reject' ? (
          <button onClick={handleSubmitForApproval} disabled={loading} style={{ marginTop: 8, marginLeft: 8 }}>
            Submit Month for Approval
          </button>
        ) : null}
      </div>

<div className="card">
        <h4>Timesheets</h4>

        <div style={{ marginBottom: 8 }}>
          <label>Month: </label>
          <select value={selectedMonth} onChange={e => setSelectedMonth(Number(e.target.value))}>
            {Array.from({ length: 12 }, (_, i) => i + 1).map(m => <option key={m} value={m}>{m}</option>)}
          </select>
          <label style={{ marginLeft: 8 }}>Year: </label>
          <select value={selectedYear} onChange={e => setSelectedYear(Number(e.target.value))}>
            {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i).map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>

        {loading ? <div>Loading...</div> : (
          <table border={1} cellPadding={6} style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr>
                <th>Timesheet ID</th> 
                <th>Date</th>
                <th>Name</th>
                <th>Email</th>
                <th>Client</th>
                <th>Type</th>
                <th>Hours</th>
                <th>Comments</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(timesheets) && timesheets.length > 0 ? (
                timesheets.map(ts =>
                  ts.entries.map((e, idx) => (
                    <tr key={`${ts.date}-${idx}`}>
                      {idx === 0 && (
                        <>
                          <td rowSpan={ts.entries.length}>{ts.timesheet_ID}</td>
                          <td rowSpan={ts.entries.length}>{ts.date}</td>  
                          <td rowSpan={ts.entries.length}>{ts.freelancerName}</td>
                          <td rowSpan={ts.entries.length}>{ts.freelancerEmail}</td>
                          <td>{e.clientName}</td>
                          <td>{e.hourTypeName}</td>
                          <td>{e.hoursWorked}</td>
                          <td rowSpan={ts.entries.length}>{ts.comments}</td>
                          <td rowSpan={ts.entries.length}>{ts.status}</td>
                          <td rowSpan={ts.entries.length}>
                            {(ts.status === 'Draft' || ts.status === 'Reject') && (
                              <button onClick={() => handleEdit(ts)}>Edit</button>
                            )}
                          </td>
                        </>
                      )}
                      {idx !== 0 && (
                        <>
                          <td>{e.clientName}</td>
                          <td>{e.hourTypeName}</td>
                          <td>{e.hoursWorked}</td>
                        </>
                      )}
                    </tr>
                  ))
                )
              ) : (
                <tr>
                  <td colSpan={10}>No timesheets available</td> 
                </tr>
              )}

              {summary && (
                <tr style={{ fontWeight: 'bold', background: '#f0f0f0' }}>
                  <td colSpan={10}>
                    Total Hours Worked: {summary.totalHours} | Regular: {summary.totalRegularHours} | Overtime: {summary.totalOvertimeHours}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}



