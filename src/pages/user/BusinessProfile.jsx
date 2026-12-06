import { useEffect, useState } from 'react';
import { getMyProfile, saveMyProfile } from '../../services/businessProfileService.js';
const empty = { businessName: '', businessType: '', sector: '', description: '', country: 'Nigeria', operatingLocation: '', servicesOffered: '', processingRole: 'unsure', processesPersonalData: true, personalDataCategories: '', dataSubjectCategories: '', processesChildrenData: false, processesSensitiveData: false, usesThirdPartyProcessors: false, transfersDataInternationally: false, usesDirectMarketing: false, usesAutomatedDecisions: false };
function profileToForm(profile) {
  return { businessName: profile.businessName || '', businessType: profile.businessType || '', sector: profile.sector || '', description: profile.description || '', country: profile.country || 'Nigeria', operatingLocation: profile.operatingLocation || '', servicesOffered: profile.servicesOffered || '', processingRole: profile.processingRole || 'unsure', processesPersonalData: !!profile.processesPersonalData, personalDataCategories: (profile.personalDataCategories || []).join(', '), dataSubjectCategories: (profile.dataSubjectCategories || []).join(', '), processesChildrenData: !!profile.processesChildrenData, processesSensitiveData: !!profile.processesSensitiveData, usesThirdPartyProcessors: !!profile.usesThirdPartyProcessors, transfersDataInternationally: !!profile.transfersDataInternationally, usesDirectMarketing: !!profile.usesDirectMarketing, usesAutomatedDecisions: !!profile.usesAutomatedDecisions };
}
export default function BusinessProfile() {
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [lastSave, setLastSave] = useState('No save tried yet.');
  const [savedProfile, setSavedProfile] = useState(null);
  useEffect(() => {
    (async () => {
      try {
        const { profile } = await getMyProfile();
        if (profile) { setForm(profileToForm(profile)); setSavedProfile(profile); }
      } catch (e) { setError(e.message || 'Unable to load profile'); }
      finally { setLoading(false); }
    })();
  }, []);
  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === 'checkbox' ? checked : value }));
  };
  const onSubmit = async (e) => {
    e.preventDefault();
    setError(''); setMessage('');
    if (!form.businessName || !form.businessName.trim()) {
      const msg = 'Business name is required. Type a name then save.';
      setError(msg);
      setLastSave(`Failed at ${new Date().toLocaleTimeString()} : ${msg}`);
      return;
    }
    setSaving(true);
    setLastSave(`Saving at ${new Date().toLocaleTimeString()} ...`);
    try {
      const payload = { ...form, personalDataCategories: form.personalDataCategories.split(',').map((s) => s.trim()).filter(Boolean), dataSubjectCategories: form.dataSubjectCategories.split(',').map((s) => s.trim()).filter(Boolean) };
      const result = await saveMyProfile(payload);
      const saved = result.profile || result;
      setSavedProfile(saved);
      const okMsg = `Business profile saved at ${new Date().toLocaleTimeString()}.`;
      setMessage(okMsg);
      setLastSave(`Saved at ${new Date().toLocaleTimeString()} : Server said OK. Name = ${saved.businessName || form.businessName}`);
      try {
        const fresh = await getMyProfile();
        if (fresh.profile) { setForm(profileToForm(fresh.profile)); setSavedProfile(fresh.profile); }
        else { setLastSave('Saved but reload found no profile. Backend did not persist.'); setError('Saved but reload found no profile. Backend did not persist.'); }
      } catch (refetchErr) { console.log('Refetch failed', refetchErr); }
    } catch (err) {
      const detail = err.serverMessage || err.message || 'Unknown error';
      const code = err.status ? ` (Status ${err.status})` : '';
      const msg = `Save failed${code}: ${detail}`;
      setError(msg);
      setLastSave(`Failed at ${new Date().toLocaleTimeString()}${code}: ${detail}`);
      console.log('Profile save failed', err);
    } finally { setSaving(false); }
  };
  if (loading) return <div className="page-loader"><span className="spinner" /> Loading...</div>;
  return (
    <>
      <div className="page-header"><div><h1>Business Profile</h1><p>This decides which rules apply to you.</p></div></div>
      <div className="card" style={{ marginBottom: '1rem' }}>
        <strong>Save status:</strong> {saving ? 'Saving...' : lastSave}
        {savedProfile && <div className="small muted">Last saved on server: {savedProfile.businessName} | {savedProfile.country} | {savedProfile.sector}</div>}
      </div>
      {error && <div className="form-error">{error}</div>}
      {message && <div className="form-success">{message}</div>}
      <form onSubmit={onSubmit} className="card">
        <div className="field"><label>Business name *</label><input name="businessName" value={form.businessName} onChange={onChange} required /></div>
        <div className="field"><label>Business type</label><input name="businessType" value={form.businessType} onChange={onChange} placeholder="e.g. Online shop" /></div>
        <div className="field"><label>Sector</label><input name="sector" value={form.sector} onChange={onChange} placeholder="e.g. Retail, SaaS" /></div>
        <div className="field"><label>Description</label><input name="description" value={form.description} onChange={onChange} /></div>
        <div className="field"><label>Country</label><input name="country" value={form.country} onChange={onChange} /></div>
        <div className="field"><label>Operating location</label><input name="operatingLocation" value={form.operatingLocation} onChange={onChange} /></div>
        <div className="field"><label>Services offered</label><input name="servicesOffered" value={form.servicesOffered} onChange={onChange} /></div>
        <div className="field"><label>Processing role</label><select className="input" name="processingRole" value={form.processingRole} onChange={onChange}><option value="controller">Controller</option><option value="processor">Processor</option><option value="both">Both</option><option value="unsure">Unsure</option></select></div>
        <div className="field"><label>Personal data categories (comma separated)</label><input name="personalDataCategories" value={form.personalDataCategories} onChange={onChange} placeholder="Names, Phone, Email" /></div>
        <div className="field"><label>Data subject categories (comma separated)</label><input name="dataSubjectCategories" value={form.dataSubjectCategories} onChange={onChange} placeholder="Customers, Staff" /></div>
        {[['processesPersonalData', 'We process personal data'], ['processesChildrenData', 'We process children data'], ['processesSensitiveData', 'We process sensitive data'], ['usesThirdPartyProcessors', 'We use third party processors'], ['transfersDataInternationally', 'We transfer data internationally'], ['usesDirectMarketing', 'We use direct marketing'], ['usesAutomatedDecisions', 'We use automated decisions']].map(([name, label]) => (
          <label key={name} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}><input type="checkbox" name={name} checked={form[name]} onChange={onChange} /> {label}</label>
        ))}
        <button className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save profile'}</button>
        <p className="small muted">If nothing shows, press F12 and check the console log.</p>
      </form>
    </>
  );
}
