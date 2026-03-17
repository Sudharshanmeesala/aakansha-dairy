// API Configuration
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const API_CONFIG = {
  baseURL: API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  }
};

export default API_CONFIG;