import { Link } from 'react-router-dom';
import './Home.css';

const SPECIALTIES = ['Cardiologist','Dermatologist','Neurologist','Orthopedic','Psychiatrist','Pediatrician','Gynecologist','ENT Specialist'];
const STATS = [{ num: '5,000+', label: 'Verified Doctors' }, { num: '50+', label: 'Specialties' }, { num: '2M+', label: 'Appointments' }, { num: '200+', label: 'Cities' }];

export default function Home() {
  return (
    <div className="page home-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">🇮🇳 India's Trusted Healthcare Platform</div>
          <h1>Your health, in <em>trusted</em> hands.</h1>
          <p>Find verified doctors, book appointments instantly, and manage your complete health journey — all in one place.</p>
          <div className="hero-actions">
            <Link to="/doctors" className="btn btn-primary">🔍 Find a Doctor</Link>
            <Link to="/register" className="btn btn-outline">Get Started Free</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-main">
            <div className="verified-badge">✓ Verified</div>
            <div className="doc-avatar">👩‍⚕️</div>
            <h3>Dr. Priya Mehta</h3>
            <div className="doc-spec">Cardiologist · 12 yrs</div>
            <div className="doc-stars">★★★★★ <span>4.9 (318)</span></div>
            <div className="doc-fee">₹800 <span>/ consultation</span></div>
            <Link to="/doctors" className="btn btn-primary btn-full" style={{marginTop:'1rem', borderRadius:'10px'}}>Book Now →</Link>
          </div>
          <div className="floating-card card-back1" />
          <div className="floating-card card-back2" />
        </div>
      </section>

      {/* Stats */}
      <section className="stats-bar">
        {STATS.map(s => (
          <div key={s.label} className="stat">
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </section>

      {/* Specialties */}
      <section className="specialties container">
        <div className="section-header">
          <h1>Browse by Specialty</h1>
          <p>Find the right specialist for your needs</p>
        </div>
        <div className="spec-grid">
          {SPECIALTIES.map(s => (
            <Link key={s} to={`/doctors?specialty=${s}`} className="spec-card">
              <span>{s}</span>
              <span className="arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Raksha360 */}
      <section className="why-section container">
        <div className="section-header">
          <h1>Why Raksha360?</h1>
        </div>
        <div className="grid-3">
          {[
            { icon: '✓', title: 'Verified Doctors', desc: 'Every doctor is verified with their credentials and experience before listing.' },
            { icon: '⚡', title: 'Instant Booking', desc: 'Book appointments in seconds, online or in-person, 24/7.' },
            { icon: '🔒', title: 'Secure Records', desc: 'Your health records are encrypted and only accessible by you.' },
          ].map(f => (
            <div key={f.title} className="card feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>Ready to take control of your health?</h2>
        <p>Join thousands of patients who trust Raksha360</p>
        <Link to="/register" className="btn btn-gold">Create Free Account →</Link>
      </section>
    </div>
  );
}
