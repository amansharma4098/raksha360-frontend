import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';

const SPECIALTIES = [
  { icon: '🩺', name: 'General Physician' },
  { icon: '🦷', name: 'Dentist' },
  { icon: '👩', name: 'Gynecologist' },
  { icon: '🧴', name: 'Dermatologist' },
  { icon: '👂', name: 'ENT Specialist' },
  { icon: '🌿', name: 'Homeopath' },
  { icon: '🍃', name: 'Ayurveda' },
  { icon: '👁️', name: 'Ophthalmologist' },
  { icon: '🦴', name: 'Orthopedic' },
  { icon: '🧠', name: 'Psychologist' },
];

const WHY_FEATURES = [
  { icon: '✓', title: 'Verified Doctors', desc: 'Every doctor is credential-verified with degrees and experience confirmed by our team.' },
  { icon: '⚡', title: '60 Min Guaranteed', desc: 'Get a confirmed appointment within 60 minutes or your booking fee is fully refunded.' },
  { icon: '💬', title: 'Free Follow-up', desc: 'Enjoy a free 7-day follow-up consultation after every completed appointment.' },
];

const TESTIMONIALS = [
  { name: 'Priya S.', city: 'Delhi', rating: 5, text: 'Found the perfect cardiologist in minutes. The booking was seamless and the doctor was excellent. Highly recommend Raksha360!' },
  { name: 'Rahul M.', city: 'Mumbai', rating: 5, text: 'Video consultation was super easy. Doctor was punctual, thorough, and I got my prescription the same day. Amazing service!' },
  { name: 'Anjali K.', city: 'Bangalore', rating: 5, text: 'Health records feature is a game changer. All my reports in one place. The doctor could access my history instantly.' },
];

const CITIES = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Hyderabad', 'Kolkata', 'Pune', 'Ahmedabad'];

export default function Home() {
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('Delhi');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search) params.set('specialty', search);
    if (city) params.set('city', city);
    navigate(`/doctors?${params.toString()}`);
  };

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="home-hero">
        <div className="hero-inner container">
          <div className="hero-text">
            <div className="hero-badge">🇮🇳 India's Trusted Healthcare Platform</div>
            <h1>Your Health, <em>Simplified.</em></h1>
            <p>Find verified doctors, book appointments instantly, consult online — all in one place.</p>

            <form className="hero-search" onSubmit={handleSearch}>
              <div className="hs-city">
                <span>📍</span>
                <select value={city} onChange={e => setCity(e.target.value)}>
                  {CITIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="hs-divider" />
              <input
                className="hs-input"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search doctors, specialties, conditions..."
              />
              <button type="submit" className="hs-btn">Search</button>
            </form>

            <div className="hero-ctas">
              <Link to="/doctors?type=online" className="cta-card">
                <span className="cta-icon">📹</span>
                <div>
                  <div className="cta-title">Consult Online</div>
                  <div className="cta-sub">Skip the commute</div>
                </div>
              </Link>
              <Link to="/doctors" className="cta-card">
                <span className="cta-icon">📍</span>
                <div>
                  <div className="cta-title">Find Near Me</div>
                  <div className="cta-sub">In-clinic visits</div>
                </div>
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card main-card">
              <div className="hc-verified">✓ Verified Doctor</div>
              <div className="hc-avatar">👩‍⚕️</div>
              <h3>Dr. Priya Mehta</h3>
              <div className="hc-spec">Cardiologist · 12 yrs exp</div>
              <div className="hc-stars">★★★★★ <span>4.9 (318 reviews)</span></div>
              <div className="hc-fee">₹800 <span>/ consultation</span></div>
              <div className="hc-avail">🟢 Available Today</div>
              <Link to="/doctors" className="btn btn-primary btn-full" style={{marginTop:'1rem', borderRadius:'10px'}}>Book Now →</Link>
            </div>
            <div className="hero-card back-card-1" />
            <div className="hero-card back-card-2" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-strip">
        <div className="container stats-inner">
          {[
            { num: '5,000+', label: 'Verified Doctors' },
            { num: '100+', label: 'Specialties' },
            { num: '2M+', label: 'Appointments' },
            { num: '200+', label: 'Cities' },
          ].map(s => (
            <div key={s.label} className="stat-item">
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Specialties */}
      <section className="section container">
        <div className="section-header">
          <h1>Book appointments with 100+ specialties</h1>
          <p>Find the right specialist for every health concern</p>
        </div>
        <div className="spec-grid">
          {SPECIALTIES.map(s => (
            <Link key={s.name} to={`/doctors?specialty=${s.name}`} className="spec-card">
              <div className="spec-icon">{s.icon}</div>
              <div className="spec-name">{s.name}</div>
            </Link>
          ))}
        </div>
        <div style={{textAlign:'center', marginTop:'2rem'}}>
          <Link to="/doctors" className="btn btn-outline">View All Specialties →</Link>
        </div>
      </section>

      {/* Why Raksha360 */}
      <section className="why-section">
        <div className="container">
          <div className="section-header" style={{textAlign:'center'}}>
            <h1>Why Raksha360?</h1>
            <p>Trusted by millions across India</p>
          </div>
          <div className="why-grid">
            {WHY_FEATURES.map(f => (
              <div key={f.title} className="why-card">
                <div className="why-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section container">
        <div className="section-header" style={{textAlign:'center'}}>
          <h1>What our patients say</h1>
          <p>Real stories from real patients</p>
        </div>
        <div className="testi-grid">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="testi-card card">
              <div className="testi-stars">{'★'.repeat(t.rating)}</div>
              <p className="testi-text">"{t.text}"</p>
              <div className="testi-author">
                <div className="testi-avatar">{t.name[0]}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-city">{t.city}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container cta-inner">
          <div>
            <h2>Ready to take control of your health?</h2>
            <p>Join thousands of patients who trust Raksha360 for their healthcare needs.</p>
          </div>
          <Link to="/register" className="btn btn-gold" style={{fontSize:'1rem', padding:'0.9rem 2.5rem'}}>Get Started Free →</Link>
        </div>
      </section>
    </div>
  );
}
