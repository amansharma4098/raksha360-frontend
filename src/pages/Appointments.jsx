import { useState, useEffect } from 'react';
import { getMyAppointments, cancelAppointment } from '../services/api';
import { Link } from 'react-router-dom';
import './Appointments.css';

const MOCK_APPOINTMENTS = [
  { id:1, doctor:{user:{full_name:'Dr. Priya Mehta'}, specialty:'Cardiologist'}, appointment_date: new Date(Date.now() + 86400000*2).toISOString(), appointment_type:'online', status:'confirmed', symptoms:'Chest pain and breathlessness' },
  { id:2, doctor:{user:{full_name:'Dr. Arjun Sharma'}, specialty:'Dermatologist'}, appointment_date: new Date(Date.now() + 86400000*5).toISOString(), appointment_type:'in-person', status:'pending', symptoms:'Skin rash' },
  { id:3, doctor:{user:{full_name:'Dr. Sunita Rao'}, specialty:'Neurologist'}, appointment_date: new Date(Date.now() - 86400000*3).toISOString(), appointment_type:'online', status:'completed', symptoms:'Headaches' },
  { id:4, doctor:{user:{full_name:'Dr. Rahul Gupta'}, specialty:'Orthopedic'}, appointment_date: new Date(Date.now() - 86400000*10).toISOString(), appointment_type:'in-person', status:'cancelled', symptoms:'Knee pain' },
];

const EMOJI_MAP = { 'Dr. Priya Mehta':'👩‍⚕️', 'Dr. Arjun Sharma':'👨‍⚕️', 'Dr. Sunita Rao':'👩‍⚕️', 'Dr. Rahul Gupta':'👨‍⚕️' };
const STATUS_COLOR = { pending:'gold', confirmed:'teal', completed:'green', cancelled:'red' };

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('upcoming');

  useEffect(() => { fetchAppointments(); }, []);

  const fetchAppointments = async () => {
    try {
      const res = await getMyAppointments();
      setAppointments(res.data);
    } catch {
      setAppointments(MOCK_APPOINTMENTS);
    }
    setLoading(false);
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this appointment?')) return;
    try {
      await cancelAppointment(id);
      setAppointments(prev => prev.map(a => a.id === id ? {...a, status:'cancelled'} : a));
    } catch { alert('Failed to cancel'); }
  };

  const now = new Date();
  const upcoming = appointments.filter(a => new Date(a.appointment_date) >= now && a.status !== 'cancelled');
  const past = appointments.filter(a => new Date(a.appointment_date) < now || a.status === 'cancelled');

  const displayed = tab === 'upcoming' ? upcoming : past;

  if (loading) return <div className="loading">Loading appointments...</div>;

  return (
    <div className="page">
      <div className="container">
        <div className="section-header">
          <h1>My Appointments</h1>
          <p>Track and manage your upcoming and past appointments</p>
        </div>

        <div className="tabs">
          <button className={`tab-btn ${tab === 'upcoming' ? 'active' : ''}`} onClick={() => setTab('upcoming')}>
            Upcoming ({upcoming.length})
          </button>
          <button className={`tab-btn ${tab === 'past' ? 'active' : ''}`} onClick={() => setTab('past')}>
            Past ({past.length})
          </button>
        </div>

        {displayed.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📅</div>
            <h3>{tab === 'upcoming' ? 'No upcoming appointments' : 'No past appointments'}</h3>
            <p>{tab === 'upcoming' ? 'Book your first appointment with a doctor' : 'Your completed appointments will show here'}</p>
            <br />
            {tab === 'upcoming' && <Link to="/doctors" className="btn btn-primary">Find a Doctor</Link>}
          </div>
        ) : (
          <div className="appt-list">
            {displayed.map(a => {
              const d = new Date(a.appointment_date);
              const isOnline = a.appointment_type === 'online';
              const docName = a.doctor?.user?.full_name || 'Doctor';
              return (
                <div key={a.id} className={`appt-card card ${a.status}`}>
                  <div className="appt-doc-avatar">
                    {EMOJI_MAP[docName] || '👨‍⚕️'}
                  </div>
                  <div className="appt-info">
                    <div className="appt-name-row">
                      <h3>{docName}</h3>
                      <span className={`badge badge-${STATUS_COLOR[a.status]}`}>{a.status}</span>
                    </div>
                    <div className="appt-spec">{a.doctor?.specialty}</div>
                    <div className="appt-meta">
                      <span>📅 {d.toLocaleDateString('en-IN', {weekday:'short', day:'numeric', month:'short', year:'numeric'})}</span>
                      <span>🕐 {d.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</span>
                      <span>{isOnline ? '📹 Online' : '🏥 In-Person'}</span>
                    </div>
                    {a.symptoms && (
                      <div className="appt-symptoms">💬 {a.symptoms}</div>
                    )}
                  </div>
                  <div className="appt-actions">
                    {isOnline && a.status === 'confirmed' && (
                      <button className="btn btn-primary btn-sm" style={{borderRadius:'8px', marginBottom:'0.4rem'}}>
                        📹 Join Call
                      </button>
                    )}
                    {(a.status === 'confirmed' || a.status === 'pending') && (
                      <>
                        <button className="btn btn-outline btn-sm" style={{borderRadius:'8px', marginBottom:'0.4rem', width:'100%', justifyContent:'center'}}>
                          Reschedule
                        </button>
                        <button className="btn btn-danger btn-sm" style={{borderRadius:'8px', width:'100%', justifyContent:'center'}} onClick={() => handleCancel(a.id)}>
                          Cancel
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
