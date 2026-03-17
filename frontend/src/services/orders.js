import api from './api';

export const orderService = {
  async createOrder(orderData) {
    const response = await api.post('/orders', orderData);
    return response.data;
  },

  async getMyOrders() {
    const response = await api.get('/orders/my-orders');
    return response.data;
  },

  async getAllOrders() {
    const response = await api.get('/orders/all');
    return response.data;
  },

  async updateOrderStatus(orderId, status) {
    const response = await api.put(`/orders/${orderId}/status`, { status });
    return response.data;
  },

  async cancelOrder(orderId) {
    const response = await api.put(`/orders/${orderId}/cancel`);
    return response.data;
  }
};
