import api from './api';

class PaymentService {
  // Wallet operations
  async getWalletBalance() {
    const response = await api.get('/auth/wallet/');
    return response.data;
  }

  async fundWallet(data) {
    const response = await api.post('/payments/wallet/fund/', data);
    return response.data;
  }

  // Airtime purchase
  async purchaseAirtime(data) {
    const response = await api.post('/payments/airtime/purchase/', data);
    return response.data;
  }

  // Transaction history
  async getTransactionHistory(page = 1) {
    const response = await api.get(`/payments/transactions/?page=${page}`);
    return response.data;
  }

  // Get wallet balance with refresh
  async refreshWalletBalance() {
    const response = await api.get('/payments/wallet/balance/');
    return response.data;
  }
}

export default new PaymentService();