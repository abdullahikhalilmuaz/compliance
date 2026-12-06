import { useEffect, useState } from 'react';
import { getAdminRules, seedAdminRules, toggleRule, deleteRule } from '../../services/adminService.js';
export default function RuleManagement() {
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [lastAction, setLastAction] = useState('No action yet.');
  const load = async () => {
    try { const { rules } = await getAdminRules(); setRules(rules || []); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  const onSeed = async () => {
    setError(''); setMessage(''); setLastAction('Seeding...');
    try { const r = await seedAdminRules(); setMessage(r.message || 'Seed done.'); setLastAction(`Seed OK at ${new Date().toLocaleTimeString()}: ${r.message || ''}`); await load(); }
    catch (e) { const msg = `Seed failed${e.status ? ` (Status ${e.status})` : ''}: ${e.message}`; setError(msg); setLastAction(msg); console.log('Seed failed', e); }
  };
  const onToggle = async (id) => {
    setError(''); setMessage('');
    try { await toggleRule(id); setLastAction(`Toggle OK at ${new Date().toLocaleTimeString()}`); await load(); }
    catch (e) { const msg = `Toggle failed: ${e.message}`; setError(msg); setLastAction(msg); }
  };
  const onDelete = async (id) => {
    if (!window.confirm('Delete this rule?')) return;
    try { await deleteRule(id); setLastAction('Delete OK'); await load(); }
    catch (e) { setError(`Delete failed: ${e.message}`); }
  };
  if (loading) return <div className="page-loader"><span className="spinner" /> Loading...</div>;
  return (
    <>
      <div className="page-header"><div><h1>Rule Management</h1><p>{rules.length} rules in the system.</p></div><button className="btn btn-primary" onClick={onSeed}>Seed / Update rules</button></div>
      <div className="card" style={{ marginBottom: '1rem' }}><strong>Status:</strong> {lastAction}</div>
      {error && <div className="form-error">{error}</div>}
      {message && <div className="form-success">{message}</div>}
      <div className="card">
        {rules.map((r) => (
          <div key={r._id} style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', padding: '0.8rem 0', borderTop: '1px solid var(--border)' }}>
            <div><strong>{r.ruleCode} - {r.title}</strong><div className="small muted">{r.category} | {r.active ? 'Active' : 'Inactive'}</div></div>
            <div style={{ display: 'flex', gap: '0.5rem' }}><button className="btn btn-secondary" onClick={() => onToggle(r._id)}>{r.active ? 'Deactivate' : 'Activate'}</button><button className="btn btn-ghost" onClick={() => onDelete(r._id)}>Delete</button></div>
          </div>
        ))}
      </div>
    </>
  );
}
