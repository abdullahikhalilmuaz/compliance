import api from './api.js';
export const getApplicableRules = async () => {
  const { data } = await api.get('/assessments/applicable-rules');
  return data;
};
export const createAssessment = async () => {
  const { data } = await api.post('/assessments');
  return data;
};
export const getMyAssessments = async () => {
  const { data } = await api.get('/assessments');
  return data;
};
export const getAssessment = async (id) => {
  const { data } = await api.get(`/assessments/${id}`);
  return data;
};
export const submitAssessment = async (id, responses) => {
  const { data } = await api.post(`/assessments/${id}/submit`, { responses });
  return data;
};
