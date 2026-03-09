import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col footer-brand">
          <div className="footer-logo">Raksha<span>360</span></div>
          <p className="footer-tagline">India's trusted healthcare platform. Find doctors, book appointments, manage your health — all in one place.</p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook" className="social-icon">f</a>
            <a href="#" aria-label="Twitter" className="social-icon">𝕏</a>
            <a href="#" aria-label="Instagram" className="social-icon">in</a>
            <a href="#" aria-label="LinkedIn" className="social-icon">Li</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>About Raksha360</h4>
          <ul>
            <li><Link to="#">About Us</Link></li>
            <li><Link to="#">Careers</Link></li>
            <li><Link to="#">Blog</Link></li>
            <li><Link to="#">Press</Link></li>
            <li><Link to="#">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>For Patients</h4>
          <ul>
            <li><Link to="/doctors">Find Doctors</Link></li>
            <li><Link to="/doctors?type=online">Video Consult</Link></li>
            <li><Link to="/appointments">My Appointments</Link></li>
            <li><Link to="/health-records">Health Records</Link></li>
            <li><Link to="#">Health Blog</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>For Doctors</h4>
          <ul>
            <li><Link to="/register">Join as Doctor</Link></li>
            <li><Link to="#">Doctor Dashboard</Link></li>
            <li><Link to="#">Practice Management</Link></li>
            <li><Link to="#">Doctor App</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {new Date().getFullYear()} Raksha360. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="#">Privacy Policy</Link>
            <Link to="#">Terms of Service</Link>
            <Link to="#">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
