import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const CITIES = ['Delhi','Mumbai','Bangalore','Chennai','Hyderabad','Kolkata','Pune'];

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [city, setCity] = useState('Delhi');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const handleLogout = () => { logoutUser(); navigate('/'); };

  const isDoctor = user?.role === 'doctor';

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-brand">
        <Link to="/" className="logo">Raksha<span>360</span></Link>
        <div className="nav-city-sel">
          <span>📍</span>
          <select value={city} onChange={e => setCity(e.target.value)}>
            {CITIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <Link to="/doctors">Find Doctors</Link>
        <Link to="/doctors?type=online">Video Consult</Link>
        {user && !isDoctor && <Link to="/appointments">My Appointments</Link>}
        {user && !isDoctor && <Link to="/health-records">Health Records</Link>}
        {user && isDoctor && <Link to="/appointments">My Schedule</Link>}
        {user && isDoctor && <Link to="/appointments">Dashboard</Link>}
      </div>

      <div className="nav-auth">
        {user ? (
          <div className="user-chip">
            <div className="avatar">{user.full_name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}</div>
            <span>{user.full_name.split(' ')[0]}</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        ) : (
          <div className="auth-btns">
            <Link to="/login" className="btn btn-outline btn-sm">Sign In</Link>
            <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
          </div>
        )}
      </div>

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        {menuOpen ? '✕' : '☰'}
      </button>
    </nav>
  );
}
