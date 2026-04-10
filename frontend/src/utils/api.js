import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

// Add a request interceptor to include the auth token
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

export const hallService = {
    getAll: () => api.get('/halls'),
    getById: (id) => api.get(`/halls/${id}`),
    create: (data) => api.post('/halls', data),
    update: (id, data) => api.put(`/halls/${id}`, data),
    delete: (id) => api.delete(`/halls/${id}`),
};

export const bookingService = {
    getAll: () => api.get('/bookings'),
    create: (data) => api.post('/bookings', data),
    updateStatus: (id, status) => api.patch(`/bookings/${id}/status`, { status }),
};

export const paymentService = {
    getStats: () => api.get('/payments/stats'),
    getTransactions: () => api.get('/payments/transactions'),
    recordPayment: (data) => api.post('/payments', data),
};

export const customerService = {
    getAll: () => api.get('/customers'),
    getById: (id) => api.get(`/customers/${id}`),
    create: (data) => api.post('/customers', data),
    update: (id, data) => api.put(`/customers/${id}`, data),
    delete: (id) => api.delete(`/customers/${id}`),
};

export const dashboardService = {
    getStats: () => api.get('/dashboard/stats'),
    getRevenue: () => api.get('/dashboard/revenue'),
    getReports: () => api.get('/dashboard/reports'),
};

export default api;
