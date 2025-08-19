// import axios from 'axios';
// import { store } from '../Store/store';
// import { setCredentials, logout } from '../Features/Auth/AuthSlice';

// const api = axios.create({
//   baseURL: 'https://localhost:7030', 
// });

// // Request interceptor to add access token
// api.interceptors.request.use(config => {
//   const state = store.getState();
//   const token = state.auth.accessToken;
//   if (token && config.headers) {
//     config.headers['Authorization'] = `Bearer ${token}`;
//   }
//   return config;
// });

// // Response interceptor to handle 401 and refresh token
// api.interceptors.response.use(
//   response => response,
//   async error => {
//     const originalRequest = error.config;

//     if (error.response?.status === 401 && !originalRequest._retry) {
//       originalRequest._retry = true;
//       const state = store.getState();
//       const refreshToken = state.auth.refreshToken;

//       if (!refreshToken) {
//         store.dispatch(logout());
//         return Promise.reject(error);
//       }

//       try {
//         const response = await axios.post('/api/Auth/RefreshToken', {
//           AccessToken: state.auth.accessToken,
//           RefreshToken: refreshToken,
//         });

//         const { accessToken, refreshToken: newRefreshToken } = response.data;

//         store.dispatch(
//           setCredentials({
//             accessToken,
//             refreshToken: newRefreshToken,
//             userName: state.auth.userName ?? '',
//             role: state.auth.role ?? '',
//           })
//         );

//         originalRequest.headers['Authorization'] = `Bearer ${accessToken}`;
//         return api(originalRequest);
//       } catch (err) {
//         store.dispatch(logout());
//         return Promise.reject(err);
//       }
//     }

//     return Promise.reject(error);
//   }
// );

// export default api;




// import axios from 'axios';
// import { useSelector } from 'react-redux';
// import type { RootState } from '../store';

// const api = axios.create({
//   baseURL: 'https://localhost:7030/api',
//   timeout: 15000
// });

// api.interceptors.request.use((config) => {
//   const token = useSelector((state : RootState) => state.auth.token);

//   if (token && config.headers) {
//     config.headers['Authorization'] = `Bearer ${token}`;
//   }
//   return config;
// });

// export default api;


// import axios from 'axios';
// //import { store } from '../store';  import the Redux store directly
// export const getApiInstance = (token ?: string) => {
//   const api = axios.create({
//   baseURL: 'https://localhost:7030/api',
//   timeout: 15000,
// });

// api.interceptors.request.use((config) => {
//   //const token = store.getState().auth.token;

//   if (token && config.headers) {
//     config.headers['Authorization'] = `Bearer ${token}`;
//   }

//   return config;
// });
// return api;
// };
//export default api;

// import axios from 'axios';

// const api = axios.create({
//   baseURL: 'https://localhost:7030/api',
//   timeout: 15000,
// });

// export default api;



// import axios from 'axios';

// let authToken: string | null = null; 

// export const setAuthToken = (token: string | null) => {
//   authToken = token;
// };

// const api = axios.create({
//   baseURL: 'https://localhost:7030/api',
// });

// api.interceptors.request.use((config) => {
//   if (authToken && config.headers) {
//     config.headers['Authorization'] = `Bearer ${authToken}`;
//   }
//   return config;
// });

// export default api;


// import axios from 'axios';

// const api = axios.create({
//   baseURL: 'https://localhost:7030/api',
// });

// // Set token in Axios headers and optionally in localStorage
// export const setAuthToken = (token: string | null) => {
//   if (token) {
//     api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//     localStorage.setItem('token', token);
//   } else {
//     delete api.defaults.headers.common['Authorization'];
//     localStorage.removeItem('token');
//   }
// };

// // Initialize token from localStorage on app start
// const token = localStorage.getItem('token');
// if (token) {
//   setAuthToken(token);
// }

// export default api;


// import axios from 'axios';

// const api = axios.create({
//   baseURL: 'https://localhost:7030/api',
// });

// // Request interceptor: attach token for every request
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem('token'); // always read latest token
//   console.log('Sending request to:', config.url, 'with token:', token);
//   if (token && config.headers) {
//     config.headers['Authorization'] = `Bearer ${token}`;
//   }
//   return config;
// });

// export const setAuthToken = (token: string | null) => {
//   if (token) {
//     localStorage.setItem('token', token);
//   } else {
//     localStorage.removeItem('token');
//   }
// };

// export default api;

import axios from 'axios';

const api = axios.create({
  baseURL: 'https://localhost:7030/api',
});

api.interceptors.request.use((config) =>
{
  const token = localStorage.getItem('token');
  if (token) {
      const encodedToken = encodeURIComponent(token);
    config.headers['Authorization'] = "Bearer " + encodedToken;
    console.log('Axios default token set from localStorage:', token);
  } 
  else {
    console.log('No token in localStorage on startup');
  }

  return config;
},(error) => Promise.reject(error))


export default api;
