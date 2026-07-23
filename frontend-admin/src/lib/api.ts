import axios from 'axios';

// Khởi tạo instance của axios
export const api = axios.create({
  baseURL: 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Cài đặt interceptor để đính kèm access_token vào header
api.interceptors.request.use(
  (config) => {
    // Chỉ truy cập localStorage trên trình duyệt (client-side)
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('access_token');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
