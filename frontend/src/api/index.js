import axios from 'axios';

const API = axios.create({ baseURL: process.env.REACT_APP_API_URL });

API.interceptors.request.use((req) => {
  if (localStorage.getItem('userInfo')) {
    req.headers.Authorization = `Bearer ${JSON.parse(localStorage.getItem('userInfo')).token}`;
  }
  return req;
});

export const login = (formData) => API.post('/api/users/login', formData);
export const register = (formData) => API.post('/api/users', formData);
export const forgotPassword = (formData) => API.post('/api/users/forgot-password', formData);

export const fetchIncidents = () => API.get('/api/incidents');
export const fetchIncident = (id) => API.get(`/api/incidents/${id}`);
export const createIncident = (newIncident) => API.post('/api/incidents', newIncident);
export const updateIncident = (id, updatedIncident) => API.put(`/api/incidents/${id}`, updatedIncident);