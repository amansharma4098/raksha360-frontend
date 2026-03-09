import axios from 'axios';

const API = axios.create({
  baseURL: 'https://raksha360-backend-production.up.railway.app/api',
});

// Attach token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', new URLSearchParams({
  username: data.email, password: data.password
}), { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
export const getMe = () => API.get('/auth/me');

// Doctors
export const getDoctors = (params) => API.get('/doctors/', { params });
export const getDoctor = (id) => API.get(`/doctors/${id}`);
export const getDoctorSlots = (id, date) => API.get(`/doctors/${id}/slots`, { params: { date } });
export const getDoctorReviews = (id) => API.get(`/doctors/${id}/reviews`);

// Appointments
export const bookAppointment = (data) => API.post('/appointments/', data);
export const getMyAppointments = () => API.get('/appointments/my');
export const cancelAppointment = (id) => API.delete(`/appointments/${id}`);

// Health Records
export const getHealthRecords = () => API.get('/health-records/');
export const addHealthRecord = (data) => API.post('/health-records/', data);
export const deleteHealthRecord = (id) => API.delete(`/health-records/${id}`);

export default API;
