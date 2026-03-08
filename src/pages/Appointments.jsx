import { useState, useEffect } from 'react';
import { getMyAppointments, cancelAppointment } from '../services/api';
import { Link } from 'react-router-dom';
import './Appointments.css';

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchAppointments(); }, []);

  const fetchAppointments = async () => {
    try {
      const res = await getMyAppointments();
      setAppointments(res.data);
    } catch { setAppointments([]); }
    setLoading(false);
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this appointment?')) return;
    try {
      await cancelAppointment(id);
      setAppointments(prev => prev.map(a => a.id === id ? {...a, status: 'cancelled'} : a));
    } catch { alert('Failed to cancel'); }
  };

  const statusColor = { pending: 'gold', confirmed: 'teal', completed: 'green', cancelled: 'red' };

  if (loading) return <div className="loading">Loading appointments...</div>;

  return (
    <div className="page">
      <div className="container">
        <div className="section-header">
          <h1>My Appointments</h1>
          <p>Track and manage your upcoming and past appointments</p>
        </div>

        {appointments.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📅</div>
            <h3>No appointments yet</h3>
            <p>Book your first appointment with a doctor</p>
            <br />
            <Link to="/doctors" className="btn btn-primary">Find a Doctor</Link>
          </div>
        ) : (
          <div className="appt-list">
            {appointments.map(a => {
              const d = new Date(a.appointment_date);
              return (
                <div key={a.id} className={`appt-card ${a.status}`}>
                  <div className="appt-date">
                    <div className="appt-day">{d.getDate()}</div>
                    <div className="appt-month">{d.toLocaleString('default', {month:'short'})}</div>
                  </div>
                  <div className="appt-info">
                    <h3>{a.doctor?.user?.full_name || 'Doctor'} · {a.doctor?.specialty}</h3>
                    <p>🕐 {d.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})} · {a.appointment_type === 'online' ? '📹 Online' : '🏥 In-Person'}</p>
                    {a.symptoms && <p style={{marginTop:'0.3rem', color:'var(--muted)', fontSize:'0.85rem'}}>💬 {a.symptoms}</p>}
                  </div>
                  <div className="appt-right">
                    <span className={`badge badge-${statusColor[a.status]}`}>{a.status}</span>
                    {a.status === 'confirmed' || a.status === 'pending' ? (
                      <button className="btn btn-outline btn-sm" style={{marginTop:'0.5rem', borderColor:'var(--red)', color:'var(--red)'}} onClick={() => handleCancel(a.id)}>
                        Cancel
                      </button>
                    ) : null}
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
