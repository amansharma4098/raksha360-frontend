import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getDoctors } from '../services/api';
import BookingModal from '../components/BookingModal';
import './Doctors.css';

const MOCK_DOCTORS = [
  { id:1, user:{full_name:'Dr. Priya Mehta'}, specialty:'Cardiologist', degree:'MBBS, MD (Cardiology)', city:'Delhi', clinic:'Apollo Heart Institute', experience_years:12, consultation_fee:800, rating:4.9, total_reviews:318, available_online:true, is_verified:true, gender:'female', languages:['English','Hindi'] },
  { id:2, user:{full_name:'Dr. Arjun Sharma'}, specialty:'Dermatologist', degree:'MBBS, DVD', city:'Mumbai', clinic:'Skin Clinic Mumbai', experience_years:8, consultation_fee:600, rating:4.7, total_reviews:241, available_online:true, is_verified:true, gender:'male', languages:['English','Hindi','Marathi'] },
  { id:3, user:{full_name:'Dr. Sunita Rao'}, specialty:'Neurologist', degree:'MBBS, DM (Neurology)', city:'Bangalore', clinic:'Neuro Care Center', experience_years:15, consultation_fee:1200, rating:4.8, total_reviews:189, available_online:true, is_verified:true, gender:'female', languages:['English','Kannada'] },
  { id:4, user:{full_name:'Dr. Rahul Gupta'}, specialty:'Orthopedic', degree:'MBBS, MS (Ortho)', city:'Delhi', clinic:'Bone & Joint Clinic', experience_years:10, consultation_fee:900, rating:4.6, total_reviews:302, available_online:false, is_verified:true, gender:'male', languages:['English','Hindi'] },
  { id:5, user:{full_name:'Dr. Meera Nair'}, specialty:'Psychiatrist', degree:'MBBS, MD (Psychiatry)', city:'Chennai', clinic:'Mind Wellness Clinic', experience_years:9, consultation_fee:1000, rating:4.9, total_reviews:156, available_online:true, is_verified:true, gender:'female', languages:['English','Tamil'] },
  { id:6, user:{full_name:'Dr. Vikram Bose'}, specialty:'Pediatrician', degree:'MBBS, MD (Pediatrics)', city:'Kolkata', clinic:'Children First Hospital', experience_years:20, consultation_fee:500, rating:4.8, total_reviews:427, available_online:true, is_verified:true, gender:'male', languages:['English','Bengali'] },
  { id:7, user:{full_name:'Dr. Ananya Singh'}, specialty:'Gynecologist', degree:'MBBS, MS (OBG)', city:'Mumbai', clinic:'Women Care Clinic', experience_years:14, consultation_fee:1100, rating:4.9, total_reviews:512, available_online:true, is_verified:true, gender:'female', languages:['English','Hindi','Marathi'] },
  { id:8, user:{full_name:'Dr. Ravi Kumar'}, specialty:'General Physician', degree:'MBBS, MD (General)', city:'Delhi', clinic:'HealthFirst Clinic', experience_years:6, consultation_fee:400, rating:4.5, total_reviews:198, available_online:true, is_verified:true, gender:'male', languages:['English','Hindi'] },
];

const SPECIALTIES = ['General Physician','Cardiologist','Dermatologist','Neurologist','Orthopedic','Psychiatrist','Pediatrician','Gynecologist','ENT Specialist','Ophthalmologist'];
const CITIES = ['Delhi','Mumbai','Bangalore','Chennai','Hyderabad','Kolkata','Pune'];
const EMOJIS = ['👨‍⚕️','👩‍⚕️','🧑‍⚕️'];

function StarRating({ rating }) {
  return (
    <span className="stars">
      {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
    </span>
  );
}

export default function Doctors() {
  const [searchParams] = useSearchParams();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [specialty, setSpecialty] = useState(searchParams.get('specialty') || '');
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [nameSearch, setNameSearch] = useState('');
  const [sortBy, setSortBy] = useState('relevance');
  const [filterOnline, setFilterOnline] = useState(false);
  const [filterGender, setFilterGender] = useState('');
  const [feeMax, setFeeMax] = useState(2000);
  const [expMin, setExpMin] = useState(0);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  useEffect(() => { fetchDoctors(); }, []);

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const res = await getDoctors({ specialty, city });
      setDoctors(res.data);
    } catch {
      setDoctors(MOCK_DOCTORS);
    }
    setLoading(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchDoctors();
  };

  const filtered = doctors
    .filter(d => {
      if (nameSearch && !d.user?.full_name?.toLowerCase().includes(nameSearch.toLowerCase())) return false;
      if (filterOnline && !d.available_online) return false;
      if (filterGender && d.gender !== filterGender) return false;
      if (d.consultation_fee > feeMax) return false;
      if (d.experience_years < expMin) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'experience') return b.experience_years - a.experience_years;
      if (sortBy === 'fee_asc') return a.consultation_fee - b.consultation_fee;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="page doctors-page">
      {/* Top search bar */}
      <div className="doc-topbar">
        <div className="container">
          <form className="doc-search-bar" onSubmit={handleSearch}>
            <input
              value={specialty}
              onChange={e => setSpecialty(e.target.value)}
              placeholder="Specialty or condition (e.g. Cardiologist, fever)"
              className="doc-search-input"
            />
            <select value={city} onChange={e => setCity(e.target.value)} className="doc-city-sel">
              <option value="">All Cities</option>
              {CITIES.map(c => <option key={c}>{c}</option>)}
            </select>
            <button type="submit" className="btn btn-primary" style={{borderRadius:'10px', padding:'0.75rem 1.5rem'}}>Search</button>
          </form>
        </div>
      </div>

      <div className="container doc-layout">
        {/* Sidebar */}
        <aside className="doc-sidebar">
          <div className="sidebar-section">
            <div className="sidebar-title">Search by Name</div>
            <input
              value={nameSearch}
              onChange={e => setNameSearch(e.target.value)}
              placeholder="Doctor name..."
              className="sidebar-input"
            />
          </div>

          <div className="sidebar-section">
            <div className="sidebar-title">Specialty</div>
            <select value={specialty} onChange={e => setSpecialty(e.target.value)} className="sidebar-input">
              <option value="">All Specialties</option>
              {SPECIALTIES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-title">City</div>
            <select value={city} onChange={e => setCity(e.target.value)} className="sidebar-input">
              <option value="">All Cities</option>
              {CITIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-title">Max Fee: ₹{feeMax}</div>
            <input type="range" min="200" max="2000" step="100" value={feeMax}
              onChange={e => setFeeMax(Number(e.target.value))} className="range-slider" />
            <div className="range-labels"><span>₹200</span><span>₹2000</span></div>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-title">Min Experience: {expMin} yrs</div>
            <input type="range" min="0" max="20" step="1" value={expMin}
              onChange={e => setExpMin(Number(e.target.value))} className="range-slider" />
            <div className="range-labels"><span>0 yrs</span><span>20 yrs</span></div>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-title">Availability</div>
            <label className="check-label">
              <input type="checkbox" checked={filterOnline} onChange={e => setFilterOnline(e.target.checked)} />
              <span>Online Consultation</span>
            </label>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-title">Gender</div>
            {['', 'male', 'female'].map(g => (
              <label key={g} className="check-label" style={{marginBottom:'0.4rem'}}>
                <input type="radio" name="gender" value={g} checked={filterGender === g} onChange={() => setFilterGender(g)} />
                <span>{g === '' ? 'Any' : g === 'male' ? 'Male Doctor' : 'Female Doctor'}</span>
              </label>
            ))}
          </div>
        </aside>

        {/* Main content */}
        <main className="doc-main">
          <div className="doc-toolbar">
            <div className="doc-count">
              {loading ? 'Searching...' : `Showing ${filtered.length} doctor${filtered.length !== 1 ? 's' : ''}`}
            </div>
            <div className="sort-row">
              <span>Sort by:</span>
              {[
                { val: 'relevance', label: 'Relevance' },
                { val: 'experience', label: 'Experience' },
                { val: 'fee_asc', label: 'Fee: Low–High' },
                { val: 'rating', label: 'Rating' },
              ].map(s => (
                <button key={s.val} className={`sort-btn ${sortBy === s.val ? 'active' : ''}`}
                  onClick={() => setSortBy(s.val)}>{s.label}</button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="loading" style={{height:'300px'}}>Finding doctors...</div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <div className="icon">🔍</div>
              <h3>No doctors found</h3>
              <p>Try adjusting your filters</p>
            </div>
          ) : (
            <div className="doc-list">
              {filtered.map((doc, i) => (
                <div key={doc.id} className="doc-card card">
                  <div className="dc-left">
                    <div className="dc-avatar">{EMOJIS[i % 3]}</div>
                  </div>
                  <div className="dc-body">
                    <div className="dc-name-row">
                      <h3 className="dc-name">{doc.user?.full_name}</h3>
                      {doc.is_verified && <span className="verified-chip">✓ Verified</span>}
                      {doc.available_online && <span className="badge badge-green">🟢 Online</span>}
                    </div>
                    <div className="dc-spec">{doc.specialty} · {doc.degree}</div>
                    <div className="dc-meta">
                      <span>⏱ {doc.experience_years} years experience</span>
                      <span>🏥 {doc.clinic || 'Private Clinic'}</span>
                      <span>📍 {doc.city}</span>
                    </div>
                    <div className="dc-rating-row">
                      <StarRating rating={doc.rating} />
                      <span className="dc-rating-num">{doc.rating}</span>
                      <span className="dc-review-count">({doc.total_reviews} reviews)</span>
                    </div>
                  </div>
                  <div className="dc-right">
                    <div className="dc-fee">₹{doc.consultation_fee}</div>
                    <div className="dc-fee-label">Consultation fee</div>
                    <span className="badge badge-teal" style={{marginBottom:'0.5rem'}}>Available Today</span>
                    <Link to={`/doctors/${doc.id}`} className="btn btn-primary btn-sm" style={{borderRadius:'8px', width:'100%', justifyContent:'center', marginBottom:'0.5rem'}}>
                      Book Appointment
                    </Link>
                    {doc.available_online && (
                      <button className="btn btn-outline btn-sm" style={{borderRadius:'8px', width:'100%', justifyContent:'center'}}
                        onClick={() => setSelectedDoctor(doc)}>
                        📹 Video Consult
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {selectedDoctor && (
        <BookingModal doctor={selectedDoctor} onClose={() => setSelectedDoctor(null)} />
      )}
    </div>
  );
}
