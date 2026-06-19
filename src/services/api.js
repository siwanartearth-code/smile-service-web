import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'https://smile-service-api.onrender.com';

const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('smile_web_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const adminAPI = {
  login:          (password) => api.post('/auth/admin', { password }),
  getBookings:    (params)   => api.get('/bookings/all', { params }),
  getDrivers:     (params)   => api.get('/drivers', { params }),
  approveDriver:  (id)       => api.patch(`/drivers/${id}/verify`, { status: 'active' }),
  rejectDriver:   (id, reason) => api.patch(`/drivers/${id}/verify`, { status: 'rejected', reason }),
  getStats:       ()         => api.get('/admin/stats'),
  getPayouts:     ()         => api.get('/admin/payouts'),
  confirmPayout:  (id)       => api.patch(`/drivers/payouts/${id}/confirm`),
};

export const bookingAPI = {
  create:       (data)      => api.post('/bookings', data),
  getEstimate:  (data)      => api.post('/bookings/price-estimate', data),
  getStatus:    (id)        => api.get(`/bookings/${id}`),
  getPayment:   (id)        => api.get(`/payments/booking/${id}`),
  initiatePayment: (bookingId, amount) => api.post('/payments/initiate', { booking_id: bookingId, amount }),
};

export const driverWebAPI = {
  login:       (phone)   => api.post('/auth/driver-web', { phone }),
  getMe:       ()        => api.get('/drivers/me'),
  getJobs:     (status)  => api.get(`/drivers/me/jobs?status=${status}`),
  getEarnings: (period)  => api.get(`/drivers/me/earnings?period=${period}`),
  setOnline:   (val)     => api.patch('/drivers/me/online', { is_online: val }),
  requestPayout: (promptpay_id) => api.post('/drivers/me/request-payout', { promptpay_id }),
};

export default api;
