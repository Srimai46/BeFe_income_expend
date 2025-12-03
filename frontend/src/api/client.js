// src/api/client.js
import axios from 'axios';

const instance = axios.create({
  baseURL: 'http://localhost:4000', // เปลี่ยนตาม backend ของคุณ
  headers: {
    'Content-Type': 'application/json',
  },
});
// เพิ่ม interceptor
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default instance;
