import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const trendService = {
  // Tüm trendleri getir
  getAllTrends: async (params = {}) => {
    try {
      const response = await api.get('/trends', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching trends:', error);
      throw error;
    }
  },

  // Tek bir trend getir
  getTrendById: async (id) => {
    try {
      const response = await api.get(`/trends/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching trend:', error);
      throw error;
    }
  },

  // Verileri yenile
  refreshData: async () => {
    try {
      const response = await api.post('/refresh');
      return response.data;
    } catch (error) {
      console.error('Error refreshing data:', error);
      throw error;
    }
  },
};

export default api;

