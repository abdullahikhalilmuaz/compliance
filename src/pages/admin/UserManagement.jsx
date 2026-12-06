import { useEffect, useState } from 'react';
import { getAdminUsers, toggleUser } from '../../services/adminService.js';
export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lastAction, setLastAction] = useState('No action yet.');
  const load = async () => {
    try { const { users } = await getAdminUsers(); setUsers(users || []); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  const onToggle = async (user) => {
    const id = user._id || user.id;
    setError(''); setLastAction(`Toggling ${user.email} ...`);
    try { const res = await toggleUser(id); setLastAction(`Toggle OK at ${new Date().toLocaleTimeString()}: ${user.email} now ${res.user && res.user.isActive ? 'Active' : 'Inactive'}`); await load(); }
    catch (e) { const msg = `Toggle failed${e.status ? ` (Status ${e.status})` : ''}: ${e.message}`; setError(msg); setLastAction(msg); console.log('Toggle user failed', e); }
  };
  if (loading) return <div className="page-loader"><span className="spinner" /> Loading...</div>;
  return (
    <>
      <div className="page-header"><div><h1>User Management</h1><p>{users.length} users</p></div></div>
      <div className="card" style={{ marginBottom: '1rem' }}><strong>Status:</strong> {lastAction}</div>
      {error && <div className="form-error">{error}</div>}
      <div className="card">
        {users.map((u) => {
          const id = u._id || u.id;
          return (
            <div key={id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.8rem 0', borderTop: '1px solid var(--border)' }}>
              <div><strong>{u.fullName}</strong><div className="small muted">{u.email} | {u.role} | {u.isActive ? 'Active' : 'Inactive'}</div></div>
              <button className="btn btn-secondary" onClick={() => onToggle(u)}>{u.isActive ? 'Deactivate' : 'Activate'}</button>
            </div>
          );
        })}
      </div>
    </>
  );
}
