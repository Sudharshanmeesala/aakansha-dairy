import api from './api';

export const authService = {
  async sendOTP(mobileNumber) {
    const response = await api.post('/auth/send-otp', { mobileNumber });
    return response.data;
  },

  async verifyOTP(mobileNumber, otp) {
    const response = await api.post('/auth/verify-otp', { mobileNumber, otp });
    return response.data;
  },

  async adminLogin(email, password) {
    const response = await api.post('/auth/admin/login', { email, password });
    return response.data;
  },

  async updateProfile(profileData) {
    const response = await api.put('/auth/profile', profileData);
    return response.data;
  },

  logout() {
    localStorage.removeItem('token');
  }
};
