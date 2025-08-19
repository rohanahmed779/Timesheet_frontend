// import React, { useEffect, useState } from 'react'
// import { useAppDispatch, useAppSelector } from '../hooks'
// import { loginThunk } from '../Thunks/AuthThunk'
// import type { LoginDTO } from '../models/index'
// import { useNavigate } from 'react-router-dom'

// export default function LoginPage(){
//   const [email,setEmail]=useState('')
//   const [password,setPassword]=useState('')
//   const dispatch = useAppDispatch()
//   const navigate = useNavigate()
//   const { error, loading } = useAppSelector(s => s.auth)
//   const  role  = useAppSelector(s => s.auth.role);

//   const handleLogin = async (e:React.FormEvent) =>{
//     e.preventDefault();

//      await dispatch(loginThunk({ email, password } as LoginDTO))
//   }

  
// useEffect(() => {
//   if (role === 'Admin') navigate('/admin');
//   else if (role && role !== 'Admin') navigate('/freelancer');
// }, [role, navigate]);

//   return (
//     <div style={{maxWidth:480, margin:'24px auto'}}>
//       <div className="card">
//         <h3>Login</h3>
//         <form onSubmit={handleLogin}>
//           <div>
//             <label className="label">Email</label><br/>
//             <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
//           </div>
//           <div style={{marginTop:8}}>
//             <label className="label">Password</label><br/>
//             <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
//           </div>
//           {error && <div style={{color:'#b91c1c', marginTop:8}}>{error}</div>}
//           <div style={{marginTop:12}}>
//             <button className="button" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</button>
//           </div>
//         </form>
//       </div>
//     </div>
//   )
// }






// import React, { useEffect, useState } from 'react';
// import { useAppDispatch, useAppSelector } from '../hooks';
// import { loginThunk } from '../Thunks/AuthThunk';
// import type { LoginDTO } from '../models';
// import { useNavigate } from 'react-router-dom';

// export default function LoginPage() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const dispatch = useAppDispatch();
//   const navigate = useNavigate();

//   const { error, loading, role, isAuthenticated } = useAppSelector(s => s.auth);

//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();
//     await dispatch(loginThunk({ email, password } as LoginDTO));
//   };

//   useEffect(() => {
//     // Only navigate when authenticated AND role is available
//     if (isAuthenticated && role) {
//       if (role === 'Admin') {
//         navigate('/admin', { replace: true });
//       } else {
//         navigate('/freelancer', { replace: true });
//       }
//     }
//   }, [isAuthenticated, role, navigate]);

//   return (
//     <div style={{ maxWidth: 480, margin: '24px auto' }}>
//       <div className="card">
//         <h3>Login</h3>
//         <form onSubmit={handleLogin}>
//           <div>
//             <label className="label">Email</label><br />
//             <input className="input" value={email} onChange={e => setEmail(e.target.value)} />
//           </div>
//           <div style={{ marginTop: 8 }}>
//             <label className="label">Password</label><br />
//             <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} />
//           </div>
//           {error && <div style={{ color: '#b91c1c', marginTop: 8 }}>{error}</div>}
//           <div style={{ marginTop: 12 }}>
//             <button className="button" type="submit" disabled={loading}>
//               {loading ? 'Signing in...' : 'Login'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }








import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks';
import { loginThunk } from '../Thunks/AuthThunk';
import type { LoginDTO } from '../models';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { error, loading, role, token } = useAppSelector(s => s.auth);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await dispatch(loginThunk({ email, password } as LoginDTO));
  };

  useEffect(() => {
    // Only run when token exists AND role is set
    if (token && role) {
      if (role === 'Admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/freelancer', { replace: true });
      }
    }
  }, [token, role, navigate]);

  return (
    <div style={{ maxWidth: 480, margin: '24px auto' }}>
      <div className="card">
        <h3>Login</h3>
        <form onSubmit={handleLogin}>
          <div>
            <label className="label">Email</label><br />
            <input
              className="input"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div style={{ marginTop: 8 }}>
            <label className="label">Password</label><br />
            <input
              className="input"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          {error && <div style={{ color: '#b91c1c', marginTop: 8 }}>{error}</div>}
          <div style={{ marginTop: 12 }}>
            <button className="button" type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Login'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
