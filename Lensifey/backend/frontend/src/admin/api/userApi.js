import axios from 'axios';

export const getMyOrders = async () => {
  try {
    const response = await axios.get('/api/orders/user', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    });
    return response;
  } catch (error) {
    throw error;
  }
};