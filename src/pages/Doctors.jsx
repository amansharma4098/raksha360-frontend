import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getDoctors } from '../services/api';
import BookingModal from '../components/BookingModal';
import './Doctors.css';

const EMOJIS = ['👨‍⚕️','👩‍⚕️','🧑‍⚕️'];

export default function Doctors() {
  const [searchParams] = useSearchParams();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [specialty, setSpecialty] = useState(searchParams.get('specialty') || '');
  const [city, setCity] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  useEffect(() => { fetchDoctors(); }, []);

  const fetchDoctors = async (params = {}) => {
    setLoading(true);
    try {
      const res = await getDoctors({ specialty, city, ...params });
      setDoctors(res.data);
    } catch {
      // show mock data if API fails
      setDoctors([
        { id:1, user:{full_name:'Dr. Priya Mehta'}, specialty:'Cardiologist', city:'Delhi', experience_years:12, consultation_fee:800, rating:4.9, total_reviews:318, available_online:true, is_verified:true },
        { id:2, user:{full_name:'Dr. Arjun Sharma'}, specialty:'Dermatologist', city:'Mumbai', experience_years:8, consultation_fee:600, rating:4.7, total_reviews:241, available_online:true, is_verified:true },
        { id:3, user:{full_name:'Dr. Sunita Rao'}, specialty:'Neurologist', city:'Bangalore', experience_years:15, consultation_fee:1200, rating:4.8, total_reviews:189, available_online:true, is_verified:true },
        { id:4, user:{full_name:'Dr. Rahul Gupta'}, specialty:'Orthopedic', city:'Delhi', experience_years:10, consultation_fee:900, rating:4.6, total_reviews:302, available_online:false, is_verified:true },
        { id:5, user:{full_name:'Dr. Meera Nair'}, specialty:'Psychiatrist', city:'Chennai', experience_years:9, consultation_fee:1000, rating:4.9, total_reviews:156, available_online:true, is_verified:true },
        { id:6, user:{full_name:'Dr. Vikram Bose'}, specialty:'Pediatrician', city:'Kolkata', experience_years:20, consultation_fee:500, rating:4.8, total_reviews:427, available_online:true, is_verified:true },
      ]);
    }
    setLoading(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchDoctors({ specialty, city });
  };

  return (
    <div className="page">
      <div className="doctors-hero">
        <h1>Find Your Doctor</h1>
        <p>Search from thousands of verified specialists across India</p>
        <form className="search-bar" onSubmit={handleSearch}>
          <input value={specialty} onChange={e => setSpecialty(e.target.value)} placeholder="Specialty (e.g. Cardiologist)" />
          <input value={city} onChange={e => setCity(e.target.value)} placeholder="City (e.g. Delhi)" />
          <button type="submit" className="btn btn-gold">Search</button>
        </form>
      </div>

      <div className="container">
        {loading ? (
          <div className="loading" style={{height:'300px'}}>Finding doctors...</div>
        ) : doctors.length === 0 ? (
          <div className="empty-state">
            <div className="icon">🔍</div>
            <h3>No doctors found</h3>
            <p>Try different search terms</p>
          </div>
        ) : (
          <div className="grid-3" style={{padding:'2rem 0'}}>
            {doctors.map((doc, i) => (
              <div key={doc.id} className="card doctor-card" onClick={() => setSelectedDoctor(doc)}>
                <div className="dc-header">
                  <div className="dc-avatar">{EMOJIS[i % 3]}</div>
                  <div>
                    <h3>{doc.user?.full_name}</h3>
                    <div className="dc-spec">{doc.specialty}</div>
                    <div className="dc-loc">📍 {doc.city}</div>
                  </div>
                </div>
                <div className="dc-tags">
                  <span className="badge badge-teal">⏱ {doc.experience_years} yrs</span>
                  <span className="badge badge-teal">{doc.available_online ? '🟢 Online' : '🏥 In-Person'}</span>
                </div>
                <div className="dc-footer">
                  <div className="dc-fee">₹{doc.consultation_fee} <span>/ visit</span></div>
                  <div className="dc-rating">★ {doc.rating} ({doc.total_reviews})</div>
                </div>
                <button className="btn btn-primary" style={{width:'100%', marginTop:'1rem', borderRadius:'10px'}}>
                  Book Appointment
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedDoctor && (
        <BookingModal doctor={selectedDoctor} onClose={() => setSelectedDoctor(null)} />
      )}
    </div>
  );
}
