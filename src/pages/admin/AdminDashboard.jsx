import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { getAdminStats } from '../../services/adminService.js';
export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    (async () => {
      try { const data = await getAdminStats(); setStats(data); }
      catch {}
      finally { setLoading(false); }
    })();
  }, []);
  const v = (n) => loading ? '...' : (n ?? 0);
  return (
    <>
      <div className="page-header"><div><h1>Administrator dashboard</h1><p>Signed in as {user?.fullName}.</p></div></div>
      <div className="grid grid-3">
        <div className="stat-card"><div className="stat-label">Registered users</div><div className="stat-value">{v(stats?.totalUsers)}</div><p className="small muted"><Link to="/admin/users">Manage users</Link></p></div>
        <div className="stat-card"><div className="stat-label">Active rules</div><div className="stat-value">{v(stats?.activeRules)}</div><p className="small muted"><Link to="/admin/rules">Manage rules</Link></p></div>
        <div className="stat-card"><div className="stat-label">Assessments</div><div className="stat-value">{v(stats?.totalAssessments)}</div><p className="small muted"><Link to="/admin/assessments">View records</Link></p></div>
      </div>
      <div className="card" style={{ marginTop: '1rem' }}><h2>Admin tools</h2><div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}><Link className="btn btn-secondary" to="/admin/rules">Rule management</Link><Link className="btn btn-secondary" to="/admin/users">User management</Link><Link className="btn btn-secondary" to="/admin/assessments">Assessment records</Link></div></div>
    </>
  );
}
