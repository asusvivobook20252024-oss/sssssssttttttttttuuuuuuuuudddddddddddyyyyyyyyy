import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

export const getImageUrl = (path: string | null) => {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${API_URL}${path}`;
};

export const downloadFile = (filePath: string, fileType: string) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const url = `${API_URL}/api/downloads/file?filePath=${encodeURIComponent(filePath)}&fileType=${fileType}`;
  const link = document.createElement('a');
  link.href = url;
  if (token) link.setAttribute('data-token', token);
  window.open(url + (token ? `&token=${token}` : ''), '_blank');
};
