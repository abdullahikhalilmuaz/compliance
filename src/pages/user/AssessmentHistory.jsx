import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyAssessments } from '../../services/assessmentService.js';
export default function AssessmentHistory() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    (async () => {
      try { const { assessments } = await getMyAssessments(); setList(assessments || []); }
      catch {}
      finally { setLoading(false); }
    })();
  }, []);
  if (loading) return <div className="page-loader"><span className="spinner" /> Loading...</div>;
  return (
    <>
      <div className="page-header"><div><h1>Assessment History</h1><p>Your past assessments.</p></div><Link className="btn btn-primary" to="/assessment">Start new assessment</Link></div>
      <div className="card">
        {list.length === 0 ? <p>No assessments yet.</p> : list.map((a) => (
          <div key={a._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.8rem 0', borderTop: '1px solid var(--border)' }}>
            <div><strong>{a.assessmentReference}</strong><div className="small muted">{new Date(a.createdAt).toLocaleString()} | {a.status} | Compliant {a.summary?.compliant || 0} / Non {a.summary?.nonCompliant || 0}</div></div>
            {a.status === 'evaluated' ? <Link className="btn btn-secondary" to={`/assessment/${a._id}`}>View report</Link> : <span className="pill pill-neutral">In progress</span>}
          </div>
        ))}
      </div>
    </>
  );
}
