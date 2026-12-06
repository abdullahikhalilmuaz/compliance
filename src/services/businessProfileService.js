import api from './api.js';
export const getMyProfile = async () => {
  const { data } = await api.get('/profile');
  return data;
};
export const saveMyProfile = async (payload) => {
  try {
    const { data } = await api.post('/profile', payload);
    return data;
  } catch (err) {
    const e = new Error(err.serverMessage || err.message || 'Save failed');
    e.status = err.status;
    e.serverMessage = err.serverMessage;
    throw e;
  }
};
