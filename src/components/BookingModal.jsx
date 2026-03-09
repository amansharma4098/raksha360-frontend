import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { bookAppointment } from '../services/api';
import { useNavigate } from 'react-router-dom';

const MORNING = ['09:00','09:30','10:00','10:30','11:00','11:30'];
const AFTERNOON = ['14:00','14:30','15:00','15:30','16:00','16:30'];
const EVENING = ['17:00','17:30','18:00','18:30'];
const UNAVAILABLE = ['09:30','11:00','15:00'];

function getDays() {
  return Array.from({length: 7}, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });
}

export default function BookingModal({ doctor, onClose }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedDay, setSelectedDay] = useState(0);
  const [time, setTime] = useState('');
  const [type, setType] = useState('in-person');
  const [symptoms, setSymptoms] = useState('');
  const [payMode, setPayMode] = useState('clinic');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');

  const days = getDays();
  const date = days[selectedDay].toISOString().split('T')[0];

  const showToast = (msg, err) => {
    setToast({ msg, err });
    setTimeout(() => setToast(''), 3500);
  };

  const handleBook = async () => {
    if (!user) { navigate('/login'); return; }
    setLoading(true);
    try {
      await bookAppointment({
        doctor_id: doctor.id,
        appointment_date: `${date}T${time}:00`,
        appointment_type: type,
        symptoms,
      });
      showToast(`✅ Appointment confirmed with ${doctor.user?.full_name}!`);
      setTimeout(() => { onClose(); navigate('/appointments'); }, 1800);
    } catch {
      showToast('Booking failed. Please try again.', true);
    }
    setLoading(false);
  };

  const fee = type === 'online' ? (doctor.online_fee || doctor.consultation_fee) : doctor.consultation_fee;

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal bm-modal">
        <button className="modal-close" onClick={onClose}>×</button>

        {/* Header */}
        <div className="bm-header">
          <div className="bm-doc-info">
            <span className="bm-avatar">{doctor.gender === 'female' ? '👩‍⚕️' : '👨‍⚕️'}</span>
            <div>
              <div className="bm-doc-name">{doctor.user?.full_name}</div>
              <div className="bm-doc-spec">{doctor.specialty}</div>
            </div>
          </div>
          <div className="bm-fee-badge">₹{fee}</div>
        </div>

        {/* Step indicator */}
        <div className="bm-steps">
          {['Date', 'Time', 'Confirm'].map((s, i) => (
            <div key={s} className={`bm-step ${step > i + 1 ? 'done' : ''} ${step === i + 1 ? 'active' : ''}`}>
              <span>{step > i + 1 ? '✓' : i + 1}</span>
              {s}
            </div>
          ))}
        </div>

        {/* Step 1: Date */}
        {step === 1 && (
          <div>
            <div className="bm-section-label">Select Date</div>
            <div className="bm-days">
              {days.map((d, i) => (
                <button key={i} className={`bm-day ${selectedDay === i ? 'active' : ''}`}
                  onClick={() => setSelectedDay(i)}>
                  <span className="bm-day-name">{d.toLocaleDateString('en-IN', {weekday:'short'})}</span>
                  <span className="bm-day-num">{d.getDate()}</span>
                  <span className="bm-day-month">{d.toLocaleDateString('en-IN', {month:'short'})}</span>
                </button>
              ))}
            </div>

            <div className="bm-section-label" style={{marginTop:'1.5rem'}}>Consultation Type</div>
            <div className="bm-type-btns">
              <button className={`bm-type-btn ${type === 'in-person' ? 'active' : ''}`} onClick={() => setType('in-person')}>
                🏥 In-Person<br /><small>₹{doctor.consultation_fee}</small>
              </button>
              {doctor.available_online && (
                <button className={`bm-type-btn ${type === 'online' ? 'active' : ''}`} onClick={() => setType('online')}>
                  📹 Online<br /><small>₹{doctor.online_fee || doctor.consultation_fee}</small>
                </button>
              )}
            </div>

            <button className="btn btn-primary btn-full" style={{borderRadius:'10px', marginTop:'1.5rem'}} onClick={() => setStep(2)}>
              Next: Choose Time →
            </button>
          </div>
        )}

        {/* Step 2: Time */}
        {step === 2 && (
          <div>
            <div className="bm-selected-date">
              📅 {days[selectedDay].toLocaleDateString('en-IN', {weekday:'long', day:'numeric', month:'long'})}
            </div>
            {[{label:'Morning', slots: MORNING}, {label:'Afternoon', slots: AFTERNOON}, {label:'Evening', slots: EVENING}].map(sec => (
              <div key={sec.label} className="bm-slot-section">
                <div className="bm-slot-label">{sec.label}</div>
                <div className="bm-slots">
                  {sec.slots.map(t => (
                    <button key={t}
                      className={`bm-slot ${time === t ? 'selected' : ''} ${UNAVAILABLE.includes(t) ? 'unavailable' : ''}`}
                      disabled={UNAVAILABLE.includes(t)}
                      onClick={() => setTime(t)}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <div style={{display:'flex', gap:'0.75rem', marginTop:'1.5rem'}}>
              <button className="btn btn-outline" style={{borderRadius:'10px', flex:1}} onClick={() => setStep(1)}>← Back</button>
              <button className="btn btn-primary" style={{borderRadius:'10px', flex:2}} disabled={!time} onClick={() => setStep(3)}>
                Next: Confirm →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Confirm */}
        {step === 3 && (
          <div>
            <div className="bm-summary">
              <div className="bm-summary-row"><span>Doctor</span><strong>{doctor.user?.full_name}</strong></div>
              <div className="bm-summary-row"><span>Date</span><strong>{days[selectedDay].toLocaleDateString('en-IN', {weekday:'short', day:'numeric', month:'short'})}</strong></div>
              <div className="bm-summary-row"><span>Time</span><strong>{time}</strong></div>
              <div className="bm-summary-row"><span>Type</span><strong>{type === 'online' ? '📹 Online' : '🏥 In-Person'}</strong></div>
              <div className="bm-summary-row bm-summary-total"><span>Consultation Fee</span><strong style={{color:'var(--teal)'}}>₹{fee}</strong></div>
            </div>

            <div className="form-group" style={{marginTop:'1rem'}}>
              <label>Symptoms / Reason for visit (optional)</label>
              <textarea rows={3} value={symptoms} onChange={e => setSymptoms(e.target.value)}
                placeholder="Briefly describe your symptoms..." style={{resize:'vertical'}} />
            </div>

            <div className="bm-section-label">Payment Mode</div>
            <div className="bm-pay-btns">
              <button className={`bm-pay-btn ${payMode === 'clinic' ? 'active' : ''}`} onClick={() => setPayMode('clinic')}>
                🏥 Pay at Clinic
              </button>
              <button className={`bm-pay-btn ${payMode === 'online' ? 'active' : ''}`} onClick={() => setPayMode('online')}>
                💳 Pay Online
              </button>
            </div>

            <div style={{display:'flex', gap:'0.75rem', marginTop:'1.5rem'}}>
              <button className="btn btn-outline" style={{borderRadius:'10px', flex:1}} onClick={() => setStep(2)}>← Back</button>
              <button className="btn btn-primary" style={{borderRadius:'10px', flex:2}} onClick={handleBook} disabled={loading}>
                {loading ? 'Booking...' : 'Confirm Booking ✓'}
              </button>
            </div>
          </div>
        )}

        {toast && <div className={`toast ${toast.err ? 'error' : 'success'}`}>{toast.msg}</div>}
      </div>

      <style>{`
        .bm-modal { max-width: 480px; }
        .bm-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem; padding:1rem; background:var(--cream); border-radius:12px; }
        .bm-doc-info { display:flex; align-items:center; gap:0.8rem; }
        .bm-avatar { font-size:2rem; }
        .bm-doc-name { font-weight:700; font-size:0.95rem; }
        .bm-doc-spec { font-size:0.8rem; color:var(--teal); font-weight:600; }
        .bm-fee-badge { background:var(--teal); color:white; padding:0.4rem 1rem; border-radius:50px; font-weight:700; font-size:1rem; }
        .bm-steps { display:flex; gap:0; margin-bottom:1.5rem; }
        .bm-step { display:flex; align-items:center; gap:0.4rem; font-size:0.8rem; color:var(--muted); font-weight:600; flex:1; }
        .bm-step span { width:22px; height:22px; border-radius:50%; background:var(--border); display:flex; align-items:center; justify-content:center; font-size:0.7rem; font-weight:700; }
        .bm-step.active span { background:var(--teal); color:white; }
        .bm-step.active { color:var(--teal); }
        .bm-step.done span { background:var(--teal-light); color:white; }
        .bm-section-label { font-size:0.8rem; font-weight:700; text-transform:uppercase; letter-spacing:0.5px; color:var(--muted); margin-bottom:0.8rem; }
        .bm-days { display:flex; gap:0.4rem; overflow-x:auto; padding-bottom:0.3rem; }
        .bm-day { flex-shrink:0; display:flex; flex-direction:column; align-items:center; padding:0.6rem 0.7rem; border-radius:10px; border:1.5px solid var(--border); background:white; cursor:pointer; font-family:'DM Sans',sans-serif; transition:all 0.15s; min-width:56px; }
        .bm-day:hover { border-color:var(--teal); }
        .bm-day.active { background:var(--teal); color:white; border-color:var(--teal); }
        .bm-day-name { font-size:0.7rem; font-weight:700; text-transform:uppercase; opacity:0.7; }
        .bm-day-num { font-size:1.1rem; font-weight:700; line-height:1; }
        .bm-day-month { font-size:0.65rem; opacity:0.7; }
        .bm-type-btns { display:flex; gap:0.75rem; }
        .bm-type-btn { flex:1; padding:0.8rem; border:2px solid var(--border); border-radius:12px; background:white; cursor:pointer; font-family:'DM Sans',sans-serif; font-size:0.9rem; font-weight:600; text-align:center; transition:all 0.15s; line-height:1.5; }
        .bm-type-btn small { font-size:0.8rem; color:var(--muted); font-weight:400; }
        .bm-type-btn.active { border-color:var(--teal); color:var(--teal); background:rgba(10,110,114,0.06); }
        .bm-selected-date { background:rgba(10,110,114,0.08); color:var(--teal); padding:0.6rem 1rem; border-radius:8px; font-size:0.88rem; font-weight:600; margin-bottom:1.2rem; }
        .bm-slot-section { margin-bottom:1rem; }
        .bm-slot-label { font-size:0.75rem; font-weight:700; color:var(--muted); text-transform:uppercase; letter-spacing:0.5px; margin-bottom:0.5rem; }
        .bm-slots { display:flex; gap:0.4rem; flex-wrap:wrap; }
        .bm-slot { padding:0.4rem 0.8rem; border-radius:8px; border:1.5px solid var(--border); background:white; cursor:pointer; font-size:0.82rem; font-family:'DM Sans',sans-serif; transition:all 0.15s; color:var(--deep); }
        .bm-slot:hover:not(.unavailable) { border-color:var(--teal); color:var(--teal); }
        .bm-slot.selected { background:var(--teal); color:white; border-color:var(--teal); }
        .bm-slot.unavailable { opacity:0.35; cursor:not-allowed; }
        .bm-summary { background:var(--cream); border-radius:12px; padding:1rem 1.2rem; }
        .bm-summary-row { display:flex; justify-content:space-between; padding:0.5rem 0; font-size:0.9rem; border-bottom:1px solid rgba(0,0,0,0.05); }
        .bm-summary-row:last-child { border-bottom:none; }
        .bm-summary-total { font-size:1rem; font-weight:700; }
        .bm-pay-btns { display:flex; gap:0.75rem; margin-top:0.5rem; }
        .bm-pay-btn { flex:1; padding:0.7rem; border:2px solid var(--border); border-radius:10px; background:white; cursor:pointer; font-family:'DM Sans',sans-serif; font-size:0.88rem; font-weight:600; transition:all 0.15s; }
        .bm-pay-btn.active { border-color:var(--teal); color:var(--teal); background:rgba(10,110,114,0.06); }
      `}</style>
    </div>
  );
}
