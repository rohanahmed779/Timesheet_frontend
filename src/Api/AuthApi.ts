import api from './AxiosApi'
import type{ UserDTO, LoginDTO } from '../models'

export const AuthAPI = {
  registerAdmin: (dto: UserDTO) => api.post('/api/Auth/RegisterAdmin', dto),
  login: (dto: LoginDTO) => api.post('/api/Auth/Login', dto),
  createRoles: () => api.post('/Auth/Roles')
}
