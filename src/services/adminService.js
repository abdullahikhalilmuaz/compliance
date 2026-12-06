import api from './api.js';
export const getAdminStats = async () => { const { data } = await api.get('/admin/stats'); return data; };
export const getAdminRules = async () => { const { data } = await api.get('/admin/rules'); return data; };
export const seedAdminRules = async () => {
  try { const { data } = await api.post('/admin/rules/seed'); return data; }
  catch (err) { const e = new Error(err.serverMessage || err.message || 'Seed failed'); e.status = err.status; throw e; }
};
export const toggleRule = async (id) => {
  try { const { data } = await api.patch(`/admin/rules/${id}/toggle`); return data; }
  catch (err) { const e = new Error(err.serverMessage || err.message || 'Toggle rule failed'); e.status = err.status; throw e; }
};
export const deleteRule = async (id) => { const { data } = await api.delete(`/admin/rules/${id}`); return data; };
export const getAdminUsers = async () => { const { data } = await api.get('/admin/users'); return data; };
export const toggleUser = async (id) => {
  try { const { data } = await api.patch(`/admin/users/${id}/toggle`); return data; }
  catch (err) { const e = new Error(err.serverMessage || err.message || 'Toggle user failed'); e.status = err.status; throw e; }
};
export const getAllAssessments = async () => { const { data } = await api.get('/admin/assessments'); return data; };
export const getAuditLogs = async () => { const { data } = await api.get('/admin/audit-logs'); return data; };
