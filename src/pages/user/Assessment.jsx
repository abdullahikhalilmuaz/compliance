import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getApplicableRules, createAssessment, submitAssessment } from '../../services/assessmentService.js';
export default function Assessment() {
  const navigate = useNavigate();
  const [rules, setRules] = useState([]);
  const [assessmentId, setAssessmentId] = useState(null);
  const [responses, setResponses] = useState({});
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    (async () => {
      try {
        const { rules: r } = await getApplicableRules();
        setRules(r || []);
        const { assessment } = await createAssessment();
        setAssessmentId(assessment._id);
      } catch (e) { setError(e.message || 'Unable to load assessment. Create a business profile first.'); }
      finally { setLoading(false); }
    })();
  }, []);
  const categories = useMemo(() => {
    const map = {};
    rules.forEach((r) => { if (!map[r.category]) map[r.category] = []; map[r.category].push(r); });
    return Object.entries(map);
  }, [rules]);
  const current = categories[step];
  const setAnswer = (fieldKey, value) => setResponses((p) => ({ ...p, [fieldKey]: value }));
  const onSubmit = async () => {
    setSubmitting(true);
    try {
      const { assessment } = await submitAssessment(assessmentId, responses);
      navigate(`/assessment/${assessment._id}`);
    } catch (e) { setError(e.message || 'Unable to submit'); }
    finally { setSubmitting(false); }
  };
  if (loading) return <div className="page-loader"><span className="spinner" /> Loading...</div>;
  if (error && rules.length === 0) return <div className="card"><p>{error}</p><a className="btn btn-primary" href="/profile">Go to Business Profile</a></div>;
  return (
    <>
      <div className="page-header"><div><h1>Assessment</h1><p>Answer each question honestly. Category {step + 1} of {categories.length || 1}.</p></div></div>
      {error && <div className="form-error">{error}</div>}
      {current && (
        <div className="card">
          <h2>{current[0]}</h2>
          {current[1].map((rule) => (
            <div key={rule.ruleCode} style={{ marginBottom: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
              <p><strong>{rule.question.prompt}</strong></p>
              <p className="small muted">{rule.question.helpText} | {rule.question.legalReferenceNote}</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {rule.question.options.map((opt) => (
                  <label key={opt} style={{ display: 'flex', gap: '0.3rem', alignItems: 'center', border: '1px solid var(--border)', padding: '0.4rem 0.8rem', borderRadius: '8px', cursor: 'pointer' }}><input type="radio" name={rule.question.fieldKey} checked={responses[rule.question.fieldKey] === opt} onChange={() => setAnswer(rule.question.fieldKey, opt)} /> {opt}</label>
                ))}
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
            {step > 0 && <button className="btn btn-secondary" onClick={() => setStep(step - 1)}>Back</button>}
            {step < categories.length - 1 ? <button className="btn btn-primary" onClick={() => setStep(step + 1)}>Next</button> : <button className="btn btn-primary" disabled={submitting} onClick={onSubmit}>{submitting ? 'Submitting...' : 'Submit assessment'}</button>}
          </div>
        </div>
      )}
    </>
  );
}
