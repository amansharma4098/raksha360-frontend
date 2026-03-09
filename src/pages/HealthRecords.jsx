import { useState, useEffect } from 'react';
import { getHealthRecords, addHealthRecord, deleteHealthRecord } from '../services/api';
import './HealthRecords.css';

const ICONS = { prescription: '💊', lab_report: '🧪', diagnosis: '📋', vaccination: '💉' };
const TAB_TYPES = [
  { key: 'all', label: 'All Records' },
  { key: 'prescription', label: 'Prescriptions' },
  { key: 'lab_report', label: 'Lab Reports' },
  { key: 'diagnosis', label: 'Diagnoses' },
  { key: 'vaccination', label: 'Vaccinations' },
];

const MOCK_RECORDS = [
  { id:1, title:'Blood Test Report', record_type:'lab_report', doctor_name:'Dr. Priya Mehta', hospital_name:'Apollo Hospital', record_date:'2025-01-15', description:'Complete blood count, all values within normal range.' },
  { id:2, title:'Amoxicillin Prescription', record_type:'prescription', doctor_name:'Dr. Ravi Kumar', hospital_name:'HealthFirst Clinic', record_date:'2025-02-01', description:'500mg twice daily for 7 days for throat infection.' },
  { id:3, title:'COVID-19 Vaccine (2nd dose)', record_type:'vaccination', doctor_name:'', hospital_name:'Community Health Center', record_date:'2024-08-20', description:'Covishield 2nd dose administered.' },
];

export default function HealthRecords() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title:'', record_type:'prescription', doctor_name:'', hospital_name:'', record_date:'', description:'' });
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchRecords(); }, []);

  const fetchRecords = async () => {
    try {
      const res = await getHealthRecords();
      setRecords(res.data);
    } catch {
      setRecords(MOCK_RECORDS);
    }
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
    } catch {
      // optimistic local add
      setRecords(prev => [{ id: Date.now(), ...form }, ...prev]);
      setShowModal(false);
      setForm({ title:'', record_type:'prescription', doctor_name:'', hospital_name:'', record_date:'', description:'' });
    }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this record?')) return;
    try {
      await deleteHealthRecord(id);
    } catch {}
    setRecords(prev => prev.filter(r => r.id !== id));
  };

  const filtered = activeTab === 'all' ? records : records.filter(r => r.record_type === activeTab);
  const sorted = [...filtered].sort((a, b) => new Date(b.record_date || 0) - new Date(a.record_date || 0));

  if (loading) return <div className="loading">Loading records...</div>;

  return (
    <div className="page">
      <div className="container">
        <div className="section-header" style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end'}}>
          <div>
            <h1>Health Records</h1>
            <p>Your complete medical history, securely stored</p>
          </div>
          <div style={{display:'flex', gap:'0.75rem'}}>
            <button className="btn btn-outline btn-sm" style={{borderRadius:'8px'}}>⬆ Upload Document</button>
            <button className="btn btn-primary btn-sm" style={{borderRadius:'8px'}} onClick={() => setShowModal(true)}>+ Add Record</button>
          </div>
        </div>

        <div className="tabs">
          {TAB_TYPES.map(t => (
            <button key={t.key} className={`tab-btn ${activeTab === t.key ? 'active' : ''}`} onClick={() => setActiveTab(t.key)}>
              {t.label} {t.key !== 'all' && <span className="tab-count">({records.filter(r => r.record_type === t.key).length})</span>}
            </button>
          ))}
        </div>

        {sorted.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📂</div>
            <h3>No {activeTab === 'all' ? '' : activeTab.replace('_',' ')} records yet</h3>
            <p>Add your first record to get started</p>
            <br />
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>Add Record</button>
          </div>
        ) : (
          <div className="hr-timeline">
            {sorted.map(r => (
              <div key={r.id} className="hr-item">
                <div className="hr-date-col">
                  {r.record_date && (
                    <>
                      <div className="hr-day">{new Date(r.record_date).getDate()}</div>
                      <div className="hr-month">{new Date(r.record_date).toLocaleDateString('en-IN', {month:'short', year:'numeric'})}</div>
                    </>
                  )}
                </div>
                <div className="hr-dot-line">
                  <div className="hr-dot" style={{background: r.record_type === 'prescription' ? 'var(--teal)' : r.record_type === 'lab_report' ? '#3b82f6' : r.record_type === 'vaccination' ? '#16a34a' : 'var(--gold)'}} />
                  <div className="hr-line" />
                </div>
                <div className="card hr-card">
                  <div className="hr-card-header">
                    <div className="hr-icon-badge">{ICONS[r.record_type] || '📄'}</div>
                    <div className="hr-card-main">
                      <span className="hr-type-label">{r.record_type?.replace('_',' ')}</span>
                      <h3 className="hr-title">{r.title}</h3>
                    </div>
                    <button className="hr-del-btn" onClick={() => handleDelete(r.id)}>✕</button>
                  </div>
                  <div className="hr-card-meta">
                    {r.doctor_name && <span>👨‍⚕️ {r.doctor_name}</span>}
                    {r.hospital_name && <span>🏥 {r.hospital_name}</span>}
                  </div>
                  {r.description && <p className="hr-desc">{r.description}</p>}
                </div>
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
            <div className="form-group"><label>Notes</label><textarea rows={3} value={form.description} onChange={e => setForm({...form, description:e.target.value})} placeholder="Additional notes..." style={{resize:'vertical'}} /></div>
            <button className="btn btn-primary btn-full" onClick={handleAdd} disabled={saving}>{saving ? 'Saving...' : 'Save Record'}</button>
          </div>
        </div>
      )}
    </div>
  );
}
