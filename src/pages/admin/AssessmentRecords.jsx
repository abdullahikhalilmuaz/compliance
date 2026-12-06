import { useEffect, useState } from 'react';
import { getAllAssessments, getAuditLogs } from '../../services/adminService.js';
export default function AssessmentRecords() {
  const [assessments, setAssessments] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    (async () => {
      try {
        const [a, l] = await Promise.all([getAllAssessments(), getAuditLogs()]);
        setAssessments(a.assessments || []);
        setLogs(l.logs || []);
      } catch {}
      finally { setLoading(false); }
    })();
  }, []);
  if (loading) return <div className="page-loader"><span className="spinner" /> Loading...</div>;
  return (
    <>
      <div className="page-header"><div><h1>Assessment Records</h1><p>{assessments.length} assessments</p></div></div>
      <div className="card"><h2>Assessments</h2>{assessments.map((a) => (<div key={a._id} style={{ padding: '0.6rem 0', borderTop: '1px solid var(--border)' }}><strong>{a.assessmentReference}</strong><div className="small muted">{a.userId?.email} | {a.status} | {new Date(a.createdAt).toLocaleString()}</div></div>))}</div>
      <div className="card" style={{ marginTop: '1rem' }}><h2>Audit Logs</h2>{logs.map((log) => (<div key={log._id} style={{ padding: '0.6rem 0', borderTop: '1px solid var(--border)' }}><strong>{log.action}</strong><div className="small muted">{log.actorId?.email} | {log.entityType} | {log.description} | {new Date(log.createdAt).toLocaleString()}</div></div>))}</div>
    </>
  );
}
