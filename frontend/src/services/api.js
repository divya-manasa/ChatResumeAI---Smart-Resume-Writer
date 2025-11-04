import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/api/auth/register', userData),
  login: (credentials) => api.post('/api/auth/login', new URLSearchParams(credentials), {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  }),
  getCurrentUser: () => api.get('/api/auth/me'),
};

// Profile API
export const profileAPI = {
  getProfile: () => api.get('/api/profile'),
  updateProfile: (profileData) => api.put('/api/profile', profileData),
};

// Resume API
export const resumeAPI = {
  generateResume: (data) => api.post('/api/resume/generate', data),
  analyzeResume: (resumeId, jobDescription) => 
    api.post(`/api/resume/analyze?resume_id=${resumeId}&job_description=${encodeURIComponent(jobDescription)}`),
  listResumes: () => api.get('/api/resume/list'),
  getResume: (id) => api.get(`/api/resume/${id}`),
  updateResume: (id, data) => api.put(`/api/resume/${id}`, data),
  deleteResume: (id) => api.delete(`/api/resume/${id}`),
  exportResume: (id) => api.post(`/api/resume/${id}/export`),
};

// Template API
export const templateAPI = {
  getTemplates: () => api.get('/api/templates'),
};

export default api;
