import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5002/api'
});

API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const explainStation = (payload) => API.post('/explain-station', payload);
export const resetData = () => API.delete('/reset-data');

export default API;