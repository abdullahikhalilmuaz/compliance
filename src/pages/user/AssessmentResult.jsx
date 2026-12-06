import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getAssessment } from '../../services/assessmentService.js';
export default function AssessmentResult() {
  const { id } = useParams();
  const [assessment, setAssessment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    (async () => {
      try { const { assessment } = await getAssessment(id); setAssessment(assessment); }
      catch (e) { setError(e.message || 'Unable to load result'); }
      finally { setLoading(false); }
    })();
  }, [id]);
  if (loading) return <div className="page-loader"><span className="spinner" /> Loading...</div>;
  if (error) return <div className="form-error">{error}</div>;
  if (!assessment) return <div>Not found</div>;
  return (
    <>
      <div className="page-header"><div><h1>Assessment Result</h1><p>{assessment.assessmentReference} | {new Date(assessment.submittedAt || assessment.createdAt).toLocaleString()}</p></div></div>
      <div className="grid grid-3">
        <div className="stat-card"><div className="stat-label">Compliant</div><div className="stat-value">{assessment.summary?.compliant || 0}</div></div>
        <div className="stat-card"><div className="stat-label">Partial</div><div className="stat-value">{assessment.summary?.partiallyCompliant || 0}</div></div>
        <div className="stat-card"><div className="stat-label">Non compliant</div><div className="stat-value">{assessment.summary?.nonCompliant || 0}</div></div>
      </div>
      <div className="card" style={{ marginTop: '1rem' }}>
        <h2>Results</h2>
        {(assessment.results || []).map((r) => (
          <div key={r.ruleCode} style={{ borderTop: '1px solid var(--border)', padding: '1rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}><strong>{r.ruleCode} - {r.title}</strong><span className="pill pill-neutral">{r.status}</span></div>
            <p className="small muted">{r.category} | {r.legalReferences?.map((x) => `${x.instrument} ${x.provision}`).join(', ')}</p>
            {r.recommendation && <p className="small"><strong>Recommendation:</strong> {r.recommendation}</p>}
            {r.reason && <p className="small muted">{r.reason}</p>}
          </div>
        ))}
      </div>
      <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}><Link className="btn btn-secondary" to="/assessments">Back to history</Link><button className="btn btn-primary" onClick={() => window.print()}>Print report</button></div>
    </>
  );
}
