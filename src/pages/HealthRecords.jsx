import { useState, useEffect } from 'react';
import { getHealthRecords, addHealthRecord, deleteHealthRecord } from '../services/api';
import './HealthRecords.css';

const ICONS = { prescription: '💊', lab_report: '🧪', diagnosis: '📋', vaccination: '💉' };

export default function HealthRecords() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title:'', record_type:'prescription', doctor_name:'', hospital_name:'', record_date:'', description:'' });
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchRecords(); }, []);

  const fetchRecords = async () => {
    try {
      const res = await getHealthRecords();
      setRecords(res.data);
    } catch { setRecords([]); }
    setLoading(false);
  };

  const handleAdd = async () => {
    if (!form.title) return alert('Please enter a title');
    setSaving(true);
    try {
      const res = await addHealthRecord(form);
      setRecords(prev => [res.data, ...prev]);
      setShowModal(false);
      setForm({ title:'', record_type:'prescription', doctor_name:'', hospital_name:'', record_date:'', description:'' });
    } catch { alert('Failed to save record'); }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this record?')) return;
    try {
      await deleteHealthRecord(id);
      setRecords(prev => prev.filter(r => r.id !== id));
    } catch { alert('Failed to delete'); }
  };

  if (loading) return <div className="loading">Loading records...</div>;

  return (
    <div className="page">
      <div className="container">
        <div className="section-header" style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end'}}>
          <div>
            <h1>Health Records</h1>
            <p>Your complete medical history, securely stored</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Add Record</button>
        </div>

        {records.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📂</div>
            <h3>No health records yet</h3>
            <p>Add your first record to get started</p>
            <br />
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>Add Record</button>
          </div>
        ) : (
          <div className="grid-3" style={{paddingBottom:'3rem'}}>
            {records.map(r => (
              <div key={r.id} className="card record-card">
                <div className={`rec-icon ${r.record_type}`}>{ICONS[r.record_type] || '📄'}</div>
                <div className="rec-type">{r.record_type?.replace('_',' ')}</div>
                <h3>{r.title}</h3>
                {r.doctor_name && <div className="rec-meta">👨‍⚕️ {r.doctor_name}</div>}
                {r.hospital_name && <div className="rec-meta">🏥 {r.hospital_name}</div>}
                {r.record_date && <div className="rec-meta">📅 {new Date(r.record_date).toLocaleDateString('en-IN')}</div>}
                {r.description && <p className="rec-desc">{r.description}</p>}
                <button className="btn btn-sm" style={{marginTop:'1rem', color:'var(--red)', border:'1px solid var(--red)', background:'transparent', borderRadius:'8px'}} onClick={() => handleDelete(r.id)}>Delete</button>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal">
            <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            <h2>Add Health Record</h2>
            <p>Store your medical documents securely</p>
            <div className="form-group"><label>Title *</label><input value={form.title} onChange={e => setForm({...form, title:e.target.value})} placeholder="e.g. Blood Test Report" /></div>
            <div className="form-group"><label>Type</label>
              <select value={form.record_type} onChange={e => setForm({...form, record_type:e.target.value})}>
                <option value="prescription">Prescription</option>
                <option value="lab_report">Lab Report</option>
                <option value="diagnosis">Diagnosis</option>
                <option value="vaccination">Vaccination</option>
              </select>
            </div>
            <div className="form-group"><label>Doctor Name</label><input value={form.doctor_name} onChange={e => setForm({...form, doctor_name:e.target.value})} placeholder="Dr. Name" /></div>
            <div className="form-group"><label>Hospital / Clinic</label><input value={form.hospital_name} onChange={e => setForm({...form, hospital_name:e.target.value})} placeholder="Hospital name" /></div>
            <div className="form-group"><label>Date</label><input type="date" value={form.record_date} onChange={e => setForm({...form, record_date:e.target.value})} /></div>
            <div className="form-group"><label>Notes</label><input value={form.description} onChange={e => setForm({...form, description:e.target.value})} placeholder="Additional notes..." /></div>
            <button className="btn btn-primary btn-full" onClick={handleAdd} disabled={saving}>{saving ? 'Saving...' : 'Save Record'}</button>
          </div>
        </div>
      )}
    </div>
  );
}
