import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getDoctor } from '../services/api';
import BookingModal from '../components/BookingModal';
import './DoctorProfile.css';

const MOCK_DOCTORS = {
  1: { id:1, user:{full_name:'Dr. Priya Mehta'}, specialty:'Cardiologist', degree:'MBBS, MD (Cardiology)', city:'Delhi', clinic:'Apollo Heart Institute', clinic_address:'Apollo Hospital, Sarita Vihar, Delhi - 110076', experience_years:12, consultation_fee:800, online_fee:600, rating:4.9, total_reviews:318, available_online:true, is_verified:true, gender:'female', bio:'Dr. Priya Mehta is a highly experienced cardiologist with over 12 years of practice. She specializes in interventional cardiology, heart failure management, and preventive cardiology. Trained at AIIMS Delhi, she has performed over 3,000 cardiac procedures and is known for her patient-first approach.' },
  2: { id:2, user:{full_name:'Dr. Arjun Sharma'}, specialty:'Dermatologist', degree:'MBBS, DVD', city:'Mumbai', clinic:'Skin Clinic Mumbai', clinic_address:'14, Marine Lines, Mumbai - 400020', experience_years:8, consultation_fee:600, online_fee:500, rating:4.7, total_reviews:241, available_online:true, is_verified:true, gender:'male', bio:'Dr. Arjun Sharma is a certified dermatologist specializing in acne, psoriasis, hair loss, and cosmetic dermatology. He has treated over 10,000 patients and is known for his evidence-based treatment approaches.' },
};

const MOCK_REVIEWS = [
  { id:1, patient:'Amit K.', rating:5, date:'2025-02-10', comment:'Excellent doctor! Very thorough and explained everything clearly. Highly recommend.' },
  { id:2, patient:'Sheena R.', rating:5, date:'2025-01-28', comment:'Best experience ever. Was on time, very professional. My health improved significantly after following her advice.' },
  { id:3, patient:'Rohit M.', rating:4, date:'2025-01-15', comment:'Very knowledgeable doctor. Waiting time was a bit long but worth it.' },
];

const SIMILAR_DOCTORS = [
  { id:3, user:{full_name:'Dr. Sunita Rao'}, specialty:'Cardiologist', experience_years:15, rating:4.8, consultation_fee:1200, city:'Bangalore' },
  { id:8, user:{full_name:'Dr. Ravi Kumar'}, specialty:'General Physician', experience_years:6, rating:4.5, consultation_fee:400, city:'Delhi' },
];

function getDays() {
  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push(d);
  }
  return days;
}

const MORNING = ['09:00','09:30','10:00','10:30','11:00','11:30'];
const AFTERNOON = ['14:00','14:30','15:00','15:30'];
const EVENING = ['17:00','17:30','18:00','18:30'];
const UNAVAIL = ['09:30','11:00','14:30'];

export default function DoctorProfile() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviews] = useState(MOCK_REVIEWS);
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedTime, setSelectedTime] = useState('');
  const [showBooking, setShowBooking] = useState(false);
  const [activeTab, setActiveTab] = useState('about');

  const days = getDays();

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await getDoctor(id);
        setDoctor(res.data);
      } catch {
        setDoctor(MOCK_DOCTORS[Number(id)] || MOCK_DOCTORS[1]);
      }
      setLoading(false);
    };
    fetchDoctor();
  }, [id]);

  if (loading) return <div className="loading">Loading doctor profile...</div>;
  if (!doctor) return <div className="empty-state"><div className="icon">👨‍⚕️</div><h3>Doctor not found</h3><Link to="/doctors" className="btn btn-primary">Back to Doctors</Link></div>;

  return (
    <div className="page dp-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="dp-breadcrumb">
          <Link to="/">Home</Link> / <Link to="/doctors">Doctors</Link> / <span>{doctor.user?.full_name}</span>
        </div>

        <div className="dp-layout">
          {/* Main content */}
          <div className="dp-main">
            {/* Profile Header */}
            <div className="card dp-header">
              <div className="dp-header-left">
                <div className="dp-avatar">
                  {doctor.gender === 'female' ? '👩‍⚕️' : '👨‍⚕️'}
                </div>
              </div>
              <div className="dp-header-info">
                <div className="dp-name-row">
                  <h1>{doctor.user?.full_name}</h1>
                  {doctor.is_verified && (
                    <span className="verified-chip">✓ Verified</span>
                  )}
                </div>
                <div className="dp-spec">{doctor.specialty} · {doctor.degree}</div>
                <div className="dp-exp">{doctor.experience_years} years of experience</div>
                <div className="dp-rating-row">
                  <span className="stars">{'★'.repeat(Math.floor(doctor.rating))}</span>
                  <span className="dp-rating-num">{doctor.rating}</span>
                  <span className="dp-review-ct">({doctor.total_reviews} reviews)</span>
                </div>
                <div className="dp-chips">
                  <span className="badge badge-teal">📍 {doctor.city}</span>
                  <span className="badge badge-teal">🏥 {doctor.clinic}</span>
                  {doctor.available_online && <span className="badge badge-green">🟢 Online Consult Available</span>}
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="tabs" style={{marginTop:'1.5rem'}}>
              {['about','reviews'].map(t => (
                <button key={t} className={`tab-btn ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
                  {t === 'about' ? 'About' : `Reviews (${reviews.length})`}
                </button>
              ))}
            </div>

            {activeTab === 'about' && (
              <>
                {/* Bio */}
                <div className="card dp-section">
                  <h2 className="dp-section-title">About Doctor</h2>
                  <p className="dp-bio">{doctor.bio || `${doctor.user?.full_name} is an experienced ${doctor.specialty} with ${doctor.experience_years} years of practice.`}</p>
                </div>

                {/* Clinic Info */}
                <div className="card dp-section">
                  <h2 className="dp-section-title">Clinic Details</h2>
                  <div className="dp-clinic-info">
                    <div className="dp-clinic-item">
                      <span className="dp-clinic-icon">🏥</span>
                      <div>
                        <div className="dp-clinic-label">Clinic Name</div>
                        <div className="dp-clinic-value">{doctor.clinic || 'Private Clinic'}</div>
                      </div>
                    </div>
                    <div className="dp-clinic-item">
                      <span className="dp-clinic-icon">📍</span>
                      <div>
                        <div className="dp-clinic-label">Address</div>
                        <div className="dp-clinic-value">{doctor.clinic_address || doctor.city}</div>
                      </div>
                    </div>
                    <div className="dp-clinic-item">
                      <span className="dp-clinic-icon">💰</span>
                      <div>
                        <div className="dp-clinic-label">In-Person Fee</div>
                        <div className="dp-clinic-value dp-fee-val">₹{doctor.consultation_fee}</div>
                      </div>
                    </div>
                    {doctor.available_online && (
                      <div className="dp-clinic-item">
                        <span className="dp-clinic-icon">📹</span>
                        <div>
                          <div className="dp-clinic-label">Online Fee</div>
                          <div className="dp-clinic-value dp-fee-val">₹{doctor.online_fee || doctor.consultation_fee}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Availability */}
                <div className="card dp-section">
                  <h2 className="dp-section-title">Availability</h2>
                  <div className="dp-days">
                    {days.map((d, i) => (
                      <button key={i} className={`dp-day-btn ${selectedDay === i ? 'active' : ''}`}
                        onClick={() => { setSelectedDay(i); setSelectedTime(''); }}>
                        <span className="dp-day-name">{d.toLocaleDateString('en-IN', {weekday:'short'})}</span>
                        <span className="dp-day-date">{d.getDate()} {d.toLocaleDateString('en-IN', {month:'short'})}</span>
                      </button>
                    ))}
                  </div>
                  <div className="dp-slots-wrap">
                    {[{label:'Morning', slots: MORNING}, {label:'Afternoon', slots: AFTERNOON}, {label:'Evening', slots: EVENING}].map(sec => (
                      <div key={sec.label} className="dp-slot-section">
                        <div className="dp-slot-label">{sec.label}</div>
                        <div className="dp-slots">
                          {sec.slots.map(t => (
                            <button key={t}
                              className={`dp-slot ${selectedTime === t ? 'selected' : ''} ${UNAVAIL.includes(t) ? 'unavailable' : ''}`}
                              disabled={UNAVAIL.includes(t)}
                              onClick={() => setSelectedTime(t)}>
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'reviews' && (
              <div className="card dp-section">
                <h2 className="dp-section-title">Patient Reviews</h2>
                <div className="dp-reviews">
                  {reviews.map(r => (
                    <div key={r.id} className="dp-review">
                      <div className="dr-header">
                        <div className="dr-avatar">{r.patient[0]}</div>
                        <div>
                          <div className="dr-name">{r.patient}</div>
                          <div className="dr-date">{new Date(r.date).toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'})}</div>
                        </div>
                        <div className="dr-stars">{'★'.repeat(r.rating)}</div>
                      </div>
                      <p className="dr-comment">{r.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Similar Doctors */}
            <div className="dp-similar">
              <h2 className="dp-section-title" style={{marginBottom:'1rem'}}>Similar Doctors</h2>
              <div className="dp-similar-grid">
                {SIMILAR_DOCTORS.map(d => (
                  <Link key={d.id} to={`/doctors/${d.id}`} className="card dp-sim-card">
                    <div className="dsc-avatar">👨‍⚕️</div>
                    <div className="dsc-name">{d.user?.full_name}</div>
                    <div className="dsc-spec">{d.specialty}</div>
                    <div className="dsc-info">⏱ {d.experience_years} yrs · ₹{d.consultation_fee}</div>
                    <div className="dsc-rating">★ {d.rating} · {d.city}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <div className="dp-sidebar">
            <div className="card dp-book-card">
              <h3>Book Appointment</h3>
              <div className="dpb-fee-row">
                <div>
                  <div className="dpb-fee-type">In-Clinic</div>
                  <div className="dpb-fee">₹{doctor.consultation_fee}</div>
                </div>
                {doctor.available_online && (
                  <div>
                    <div className="dpb-fee-type">Online</div>
                    <div className="dpb-fee">₹{doctor.online_fee || doctor.consultation_fee}</div>
                  </div>
                )}
              </div>
              {selectedTime && (
                <div className="dpb-selected">
                  ✓ Selected: <strong>{days[selectedDay].toLocaleDateString('en-IN', {weekday:'short', day:'numeric', month:'short'})}</strong> at <strong>{selectedTime}</strong>
                </div>
              )}
              <button className="btn btn-primary btn-full" onClick={() => setShowBooking(true)}
                style={{borderRadius:'10px', marginTop:'1rem'}}>
                Book Appointment
              </button>
              {doctor.available_online && (
                <button className="btn btn-outline btn-full" onClick={() => setShowBooking(true)}
                  style={{borderRadius:'10px', marginTop:'0.6rem'}}>
                  📹 Video Consult
                </button>
              )}
              <div className="dpb-note">✓ Free cancellation up to 2 hours before appointment</div>
            </div>
          </div>
        </div>
      </div>

      {showBooking && (
        <BookingModal doctor={doctor} onClose={() => setShowBooking(false)} />
      )}
    </div>
  );
}
