// import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
// import LoginPage from './Pages/Login';
// import AdminDashboard from './Pages/Admin';
// import FreelancerDashboard from './Pages/Freelancer';
// import { useAppDispatch, useAppSelector } from './hooks';
// import { logout } from './Slices/AuthSlice';

// export default function App() {
//   const { token, role } = useAppSelector((state) => state.auth);
//   const dispatch = useAppDispatch();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     dispatch(logout());
//     navigate('/login');
//   };

//   return (
//     <div className="container">
//       <div className="header">
//         <h2>Timesheet Management</h2>
//         <nav>
//             {/*token ?
//            (
//             <>
//               <p>fdfd</p>
//               {role === 'Admin' && <Link to="/admin">Admin</Link>}
//               {role !== 'Admin' && <Link to="/freelancer">Freelancer</Link>}
//               <button className="button" onClick={handleLogout}>Logout</button> 
            
//             </>
//           ) : (
//             <Link to="/login">
//               <button className="button">Login</button>
//             </Link>
//           )} */}
//            <Link to="/freelancer">Freelancer</Link>
//               {role !== 'Freelancer' && <Link to="/admin">Admin</Link>}
//               <button className="button" onClick={handleLogout}>Logout</button> 
            
             
//         </nav>
//       </div>

//       <Routes>
//         <Route path="/" element={<Navigate to="/login" />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route
//           path="/freelancer"
//           element={role === 'Freelancer' ? <FreelancerDashboard /> : <Navigate to="/login" />}
//         />
//         <Route
//           path="/admin"
//           element={token && role !== 'Freelancer' ? <AdminDashboard /> : <Navigate to="/login" />}
//         />
//       </Routes>
//     </div>
//   );
// }











// import { Routes, Route, Link, Navigate } from 'react-router-dom';
// import LoginPage from './Pages/Login';
// import AdminDashboard from './Pages/Admin';
// import FreelancerDashboard from './Pages/Freelancer';
// import { useAppDispatch, useAppSelector } from './hooks';
// import { logout } from './Slices/AuthSlice';

// export default function App() {
//   const { token, role } = useAppSelector((state) => state.auth);
//   const dispatch = useAppDispatch();

//   const handleLogout = () => {
//     dispatch(logout());
//   };

//   return (
//     <div className="container">
//       <div className="header">
//         <h2>Timesheet Management</h2>
//         <nav>
//           {token ? (
//             <>
//               {role === 'Admin' && <Link to="/admin">Admin</Link>}
//               {role === 'Freelancer' && <Link to="/freelancer">Freelancer</Link>}
//               <button className="button" onClick={handleLogout}>
//                 Logout
//               </button>
//             </>
//           ) : (
//             <Link to="/login">
//               <button className="button">Login</button>
//             </Link>
//           )}
//         </nav>
//       </div>

//       <Routes>
//         <Route path="/" element={<Navigate to="/login" replace />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route
//           path="/admin"
//           element={token && role === 'Admin' ? <AdminDashboard /> : <Navigate to="/login" replace />}
//         />
//         <Route
//           path="/freelancer"
//           element={token && role === 'Freelancer' ? <FreelancerDashboard /> : <Navigate to="/login" replace />}
//         />
//       </Routes>
//     </div>
//   );
// }






// import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
// import LoginPage from './Pages/Login';
// import AdminDashboard from './Pages/Admin';
// import FreelancerDashboard from './Pages/Freelancer';
// import { useAppDispatch, useAppSelector } from './hooks';
// import { logout } from './Slices/AuthSlice';

// export default function App() {
//   const { token, role } = useAppSelector((state) => state.auth);
//   const dispatch = useAppDispatch();
//   const navigate = useNavigate();

  

//   const handleLogout = () => {
//     dispatch(logout());
//     navigate('/login');
//   };

//   return (
//     <div className="container">
//       <div className="header">
//         <h2>Timesheet Management</h2>
//         <nav>
//             {/*token ?
//            (
//             <>
//               <p>fdfd</p>
//               {role === 'Admin' && <Link to="/admin">Admin</Link>}
//               {role !== 'Admin' && <Link to="/freelancer">Freelancer</Link>}
//               <button className="button" onClick={handleLogout}>Logout</button> 
            
//             </>
//           ) : (
//             <Link to="/login">
//               <button className="button">Login</button>
//             </Link>
//           )} */}
//            <Link to="/admin">Admin</Link>
//               {role !== 'Admin' && <Link to="/freelancer">Freelancer</Link>}
//               <Link to="/freelancer">Freelancer</Link>
//               {role !== 'Freelancer' && <Link to="/admin">Admin</Link>}
//               <button className="button" onClick={handleLogout}>Logout</button> 
             
//         </nav>
//       </div>

//       <Routes>
//         <Route path="/" element={<Navigate to="/login" />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route
//           path="/admin"
//           element={role === 'Admin' ? <AdminDashboard /> : <Navigate to="/login" />}
//         />
//         <Route
//           path="/freelancer"
//           element={token && role !== 'Admin' ? <FreelancerDashboard /> : <Navigate to="/login" />}
//         />
//       </Routes>
//     </div>
//   );
// }


import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import LoginPage from './Pages/Login';
import AdminDashboard from './Pages/Admin';
import FreelancerDashboard from './Pages/Freelancer';
import { useAppDispatch, useAppSelector } from './hooks';
import { logout } from './Slices/AuthSlice';

export default function App() {
  const { token, role } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="container">
      <div className="header">
        <h2>Timesheet Management</h2>
        <nav>
          {token ? (
            <>
              {role === 'Admin' && <Link to="/admin">Admin</Link>}
              {role !== 'Admin' && <Link to="/freelancer">Freelancer</Link>}
              <button className="button" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <Link to="/login">
              <button className="button">Login</button>
            </Link>
          )}
        </nav>
      </div>

      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/admin"
          element={role === 'Admin' ? <AdminDashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/freelancer"
          element={token && role !== 'Admin' ? <FreelancerDashboard /> : <Navigate to="/login" />}
        />
      </Routes>
    </div>
  );
}
