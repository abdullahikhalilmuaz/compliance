import axios from 'axios';
const api = axios.create({ baseURL: 'https://compliance-backend-e9q8.onrender.com/api', withCredentials: true });
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err.response?.status;
    const serverMessage = err.response?.data?.message;
    const message = serverMessage || err.message || 'Request failed';
    const error = new Error(message);
    error.status = status;
    error.serverMessage = serverMessage;
    error.responseData = err.response?.data;
    throw error;
  }
);
export default api;
