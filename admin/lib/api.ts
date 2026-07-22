import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({ baseURL: `${API_URL}/api`, headers: { 'Content-Type': 'application/json' } });

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('admin_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

export const uploadFile = async (file: File, type: string) => {
  const formData = new FormData();
  formData.append('file', file);
  const { data } = await api.post(`/admin/upload/${type}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  return data.data;
};
