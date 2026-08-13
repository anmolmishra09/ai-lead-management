import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

// Request interceptor for adding auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401 Unauthorized errors
    if (error.response && error.response.status === 401) {
      // TODO: Redirect to login or refresh token
      console.error('Unauthorized access');
    }
    return Promise.reject(error);
  }
);

// API endpoints
export const getHello = () => api.get('/');
export const getDashboardStats = () => api.get('/dashboard/stats');
export const getLeads = (params) => api.get('/leads', { params });
export const getLeadById = (id) => api.get(`/leads/${id}`);
export const createLead = (leadData) => api.post('/leads', leadData);
export const updateLead = (id, leadData) => api.put(`/leads/${id}`, leadData);
export const deleteLead = (id) => api.delete(`/leads/${id}`);
export const getAnalyticsData = () => api.get('/analytics');
export const getFollowUps = (params) => api.get('/follow-ups', { params });

export default api;