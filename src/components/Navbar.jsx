import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">Raksha<span>360</span></Link>

      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/doctors" onClick={() => setMenuOpen(false)}>Find Doctors</Link>
        {user && <Link to="/appointments" onClick={() => setMenuOpen(false)}>Appointments</Link>}
        {user && <Link to="/health-records" onClick={() => setMenuOpen(false)}>Health Records</Link>}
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

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? '✕' : '☰'}
      </button>
    </nav>
  );
}
