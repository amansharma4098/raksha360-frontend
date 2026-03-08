import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register, getMe } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

export default function Register() {
  const [form, setForm] = useState({ full_name:'', email:'', phone:'', password:'', role:'patient' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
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
      <div className="auth-card">
        <div className="auth-logo">Raksha<span>360</span></div>
        <h2>Create account</h2>
        <p>Join thousands of patients on Raksha360</p>
        {error && <div className="auth-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label>Full Name</label><input value={form.full_name} onChange={e => setForm({...form, full_name:e.target.value})} placeholder="Your full name" required /></div>
          <div className="form-group"><label>Email</label><input type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="you@example.com" required /></div>
          <div className="form-group"><label>Phone</label><input type="tel" value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} placeholder="+91 9876543210" /></div>
          <div className="form-group"><label>Password</label><input type="password" value={form.password} onChange={e => setForm({...form, password:e.target.value})} placeholder="Min 8 characters" required /></div>
          <div className="form-group"><label>I am a</label>
            <select value={form.role} onChange={e => setForm({...form, role:e.target.value})}>
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>{loading ? 'Creating account...' : 'Create Account'}</button>
        </form>
        <div className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></div>
      </div>
    </div>
  );
}
