import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register, getMe } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

function getPasswordStrength(pw) {
  if (!pw) return { score: 0, label: '', color: '' };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 1) return { score, label: 'Weak', color: '#E05555' };
  if (score === 2) return { score, label: 'Fair', color: '#f59e0b' };
  if (score === 3) return { score, label: 'Good', color: '#12967A' };
  return { score, label: 'Strong', color: '#0A6E72' };
}

export default function Register() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    full_name: '', email: '', phone: '', password: '', role: 'patient',
    // Doctor-only fields
    specialty: '', degree: '', experience_years: '', city: '', clinic: '',
  });
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const pwStrength = getPasswordStrength(form.password);

  const handleNext = (e) => {
    e.preventDefault();
    if (!form.full_name || !form.email || !form.password) return setError('Please fill all required fields.');
    if (form.password.length < 8) return setError('Password must be at least 8 characters.');
    if (!agreed) return setError('Please accept the terms and conditions.');
    if (form.role === 'doctor') { setError(''); setStep(2); }
    else handleSubmit();
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await register(form);
      loginUser(res.data.access_token, res.data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="page auth-page">
      <div className="auth-card auth-card-wide">
        <div className="auth-logo">Raksha<span>360</span></div>
        <h2>Create account</h2>
        <p>Join thousands of patients on Raksha360</p>

        {form.role === 'doctor' && (
          <div className="reg-steps">
            <div className={`reg-step ${step >= 1 ? 'active' : ''}`}>
              <span>1</span> Basic Info
            </div>
            <div className="reg-step-line" />
            <div className={`reg-step ${step >= 2 ? 'active' : ''}`}>
              <span>2</span> Professional Details
            </div>
          </div>
        )}

        {error && <div className="auth-error">{error}</div>}

        {step === 1 && (
          <form onSubmit={handleNext}>
            <div className="form-group">
              <label>I am a</label>
              <div className="role-btns">
                <button type="button" className={`role-btn ${form.role === 'patient' ? 'active' : ''}`}
                  onClick={() => setForm({...form, role:'patient'})}>🧑 Patient</button>
                <button type="button" className={`role-btn ${form.role === 'doctor' ? 'active' : ''}`}
                  onClick={() => setForm({...form, role:'doctor'})}>👨‍⚕️ Doctor</button>
              </div>
            </div>
            <div className="form-group">
              <label>Full Name *</label>
              <input value={form.full_name} onChange={e => setForm({...form, full_name:e.target.value})} placeholder="Your full name" required />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="you@example.com" required />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="tel" value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} placeholder="+91 9876543210" />
            </div>
            <div className="form-group">
              <label>Password *</label>
              <input type="password" value={form.password} onChange={e => setForm({...form, password:e.target.value})} placeholder="Min 8 characters" required />
              {form.password && (
                <div className="pw-strength">
                  <div className="pw-bars">
                    {[1,2,3,4].map(n => (
                      <div key={n} className="pw-bar" style={{background: n <= pwStrength.score ? pwStrength.color : '#e5e7eb'}} />
                    ))}
                  </div>
                  <span style={{color: pwStrength.color, fontSize:'0.75rem', fontWeight:600}}>{pwStrength.label}</span>
                </div>
              )}
            </div>
            <div className="form-group">
              <label className="check-label" style={{fontWeight:400, fontSize:'0.9rem'}}>
                <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
                <span>I agree to the <Link to="/terms">Terms of Service</Link> and <Link to="/privacy">Privacy Policy</Link></span>
              </label>
            </div>
            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {form.role === 'doctor' ? 'Next: Professional Details →' : loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Specialty *</label>
              <select value={form.specialty} onChange={e => setForm({...form, specialty:e.target.value})} required>
                <option value="">Select specialty</option>
                {['General Physician','Cardiologist','Dermatologist','Neurologist','Orthopedic','Psychiatrist','Pediatrician','Gynecologist','ENT Specialist','Ophthalmologist'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Degree *</label>
              <input value={form.degree} onChange={e => setForm({...form, degree:e.target.value})} placeholder="e.g. MBBS, MD (Cardiology)" required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Experience (years)</label>
                <input type="number" min="0" max="50" value={form.experience_years} onChange={e => setForm({...form, experience_years:e.target.value})} placeholder="e.g. 10" />
              </div>
              <div className="form-group">
                <label>City</label>
                <input value={form.city} onChange={e => setForm({...form, city:e.target.value})} placeholder="e.g. Delhi" />
              </div>
            </div>
            <div className="form-group">
              <label>Clinic / Hospital Name</label>
              <input value={form.clinic} onChange={e => setForm({...form, clinic:e.target.value})} placeholder="e.g. Apollo Hospital" />
            </div>
            <div style={{display:'flex', gap:'0.75rem', marginTop:'0.5rem'}}>
              <button type="button" className="btn btn-outline" onClick={() => setStep(1)} style={{flex:1, borderRadius:'10px'}}>← Back</button>
              <button type="submit" className="btn btn-primary" disabled={loading} style={{flex:2, borderRadius:'10px', padding:'0.9rem', justifyContent:'center'}}>
                {loading ? 'Creating account...' : 'Create Doctor Account'}
              </button>
            </div>
          </form>
        )}

        <div className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></div>
      </div>
    </div>
  );
}
