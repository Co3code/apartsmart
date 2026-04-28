import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost/apartment-api/api/v1' });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const getRooms = () => API.get('/rooms.php');
export const getRoom = (id) => API.get(`/rooms.php?id=${id}`);
export const createRoom = (data) => API.post('/rooms.php', data);
export const updateRoom = (id, data) => API.put(`/rooms.php?id=${id}`, data);
export const deleteRoom = (id) => API.delete(`/rooms.php?id=${id}`);
