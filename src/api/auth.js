import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost/apartment-api/api/v1' });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const register = (data) => API.post('/register.php', data);
export const login = (data) => API.post('/login.php', data);
export const logout = () => API.post('/logout.php');
