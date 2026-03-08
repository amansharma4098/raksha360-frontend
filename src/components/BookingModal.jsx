import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { bookAppointment } from '../services/api';
import { useNavigate } from 'react-router-dom';

const TIMES = ['09:00','09:30','10:00','10:30','11:00','11:30','14:00','14:30','15:00','15:30','16:00','16:30'];
const UNAVAILABLE = ['09:30','11:00'];

export default function BookingModal({ doctor, onClose }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('');
  const [type, setType] = useState('online');
  const [symptoms, setSymptoms] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (msg, err) => {
    setToast({ msg, err });
    setTimeout(() => setToast(''), 3000);
  };

  const handleBook = async () => {
    if (!user) { navigate('/login'); return; }
    if (!time) return showToast('Please select a time slot', true);

    setLoading(true);
    try {
      await bookAppointment({
        doctor_id: doctor.id,
        appointment_date: `${date}T${time}:00`,
        appointment_type: type,
        symptoms,
      });
      showToast(`✅ Appointment confirmed with ${doctor.user?.full_name}!`);
      setTimeout(() => { onClose(); navigate('/appointments'); }, 1500);
    } catch {
      showToast('Booking failed. Please try again.', true);
    }
    setLoading(false);
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>Book Appointment</h2>
        <p style={{color:'var(--teal)', fontWeight:600, marginBottom:'1.5rem'}}>
          {doctor.user?.full_name} · {doctor.specialty} · ₹{doctor.consultation_fee}
        </p>

        <div className="form-group">
          <label>Select Date</label>
          <input type="date" value={date} min={new Date().toISOString().split('T')[0]} onChange={e => setDate(e.target.value)} />
        </div>

        <div className="form-group">
          <label>Select Time</label>
          <div className="time-slots">
            {TIMES.map(t => (
              <button key={t}
                className={`time-slot ${time === t ? 'selected' : ''} ${UNAVAILABLE.includes(t) ? 'unavailable' : ''}`}
                onClick={() => !UNAVAILABLE.includes(t) && setTime(t)}
                disabled={UNAVAILABLE.includes(t)}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Type</label>
          <select value={type} onChange={e => setType(e.target.value)}>
            <option value="online">Online (Video Call)</option>
            <option value="in-person">In-Person</option>
          </select>
        </div>

        <div className="form-group">
          <label>Symptoms (optional)</label>
          <input type="text" value={symptoms} onChange={e => setSymptoms(e.target.value)} placeholder="Brief description..." />
        </div>

        <button className="btn btn-primary btn-full" onClick={handleBook} disabled={loading}>
          {loading ? 'Booking...' : 'Confirm Booking'}
        </button>

        {toast && <div className={`toast ${toast.err ? 'error' : 'success'}`}>{toast.msg}</div>}
      </div>

      <style>{`
        .time-slots { display: grid; grid-template-columns: repeat(4,1fr); gap: 0.5rem; margin-top: 0.5rem; }
        .time-slot { padding: 0.5rem; border: 1.5px solid var(--border); border-radius: 8px; font-size: 0.8rem; cursor: pointer; background: white; transition: all 0.15s; font-family: inherit; }
        .time-slot:hover:not(.unavailable) { border-color: var(--teal); color: var(--teal); }
        .time-slot.selected { background: var(--teal); color: white; border-color: var(--teal); }
        .time-slot.unavailable { opacity: 0.4; cursor: not-allowed; }
      `}</style>
    </div>
  );
}
