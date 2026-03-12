import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api/v1',
  timeout: 10000,
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    console.warn('No token found in localStorage');
  }
  return config;
});

export const getUserOrders = async () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Authentication token not found');
    }

    const response = await api.get('/orders/user', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!response.data) {
      throw new Error('Empty response from server');
    }

    return response.data;
  } catch (error) {
    let errorMessage = 'Failed to fetch orders';
    
    if (error.response) {
      // Server responded with error status
      errorMessage = error.response.data?.message || 
                    `Server error: ${error.response.status}`;
    } else if (error.request) {
      // Request was made but no response
      errorMessage = 'No response from server';
    }
    
    console.error('API Error Details:', {
      message: errorMessage,
      config: error.config,
      response: error.response?.data
    });
    
    throw new Error(errorMessage);
  }
};
// orderApi.js
export const getAllOrders = async () => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("Authentication token not found");

  const response = await api.get("/orders", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};