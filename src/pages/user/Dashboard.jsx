import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { getMyProfile } from '../../services/businessProfileService.js';
import { getMyAssessments } from '../../services/assessmentService.js';
export default function Dashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    (async () => {
      try {
        const [p, a] = await Promise.all([getMyProfile().catch(() => ({ profile: null })), getMyAssessments().catch(() => ({ assessments: [] }))]);
        setProfile(p.profile);
        setAssessments(a.assessments || []);
      } catch {}
      finally { setLoading(false); }
    })();
  }, []);
  const completed = assessments.filter((a) => a.status === 'evaluated').length;
  return (
    <>
      <div className="page-header"><div><h1>Welcome, {user?.fullName?.split(' ')[0] || 'there'}</h1><p>Your compliance assessment workspace.</p></div><Link className="btn btn-primary" to="/assessment">Start new assessment</Link></div>
      <div className="grid grid-3">
        <div className="stat-card"><div className="stat-label">Business profile</div><div className="stat-value">{profile ? profile.businessName : 'Not created'}</div><p className="small muted"><Link to="/profile">{profile ? 'Edit profile' : 'Create profile'}</Link></p></div>
        <div className="stat-card"><div className="stat-label">Assessments</div><div className="stat-value">{assessments.length}</div><p className="small muted"><Link to="/assessments">View history</Link></p></div>
        <div className="stat-card"><div className="stat-label">Completed reports</div><div className="stat-value">{completed}</div><p className="small muted">Completed assessments appear with printable reports.</p></div>
      </div>
      <div className="card" style={{ marginTop: '1rem' }}>
        <h2>Recent assessments</h2>
        {loading ? <p>Loading...</p> : assessments.length === 0 ? <p>No assessments yet. Create your profile, then start an assessment.</p> : assessments.slice(0, 5).map((a) => (<div key={a._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderTop: '1px solid var(--border)' }}><span>{a.assessmentReference} | {a.status}</span>{a.status === 'evaluated' ? <Link to={`/assessment/${a._id}`}>View report</Link> : <span className="muted">In progress</span>}</div>))}
      </div>
    </>
  );
}
