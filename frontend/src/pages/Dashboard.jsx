import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Search, ChevronRight, Activity } from 'lucide-react';

const Dashboard = () => {
  const [temples, setTemples] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    fetchTemples();
  }, []);

  const fetchTemples = async () => {
    try {
      const { data } = await axios.get('http://127.0.0.1:5000/api/temples');
      setTemples(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredTemples = temples.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ background: 'transparent', minHeight: '100vh', color: 'white', paddingBottom: '100px' }}>
      {/* Search Header */}
      <section style={{ padding: '80px 0 60px', background: 'linear-gradient(to bottom, rgba(10,10,10,0.8), transparent)' }}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 style={{ fontSize: '3.5rem', fontWeight: '900', marginBottom: '15px' }}>Divine Destinations</h1>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1.2rem', marginBottom: '40px' }}>Explore sacred shrines across the nation and begin your pilgrimage.</p>
            
            <div style={{ position: 'relative', maxWidth: '600px' }}>
              <Search size={24} style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
              <input 
                type="text" 
                placeholder="Search by temple name or location..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ 
                  width: '100%', padding: '20px 20px 20px 65px', borderRadius: '25px', 
                  background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                  color: 'white', fontSize: '1.2rem', outline: 'none', transition: 'all 0.3s'
                }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      <main className="container">
        {loading ? (
          <div style={{ padding: '100px', textAlign: 'center', color: 'var(--primary)' }}>Finding Sacred Paths...</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '40px' }}>
            {filteredTemples.map((temple, index) => (
              <motion.div
                key={temple._id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link to={`/temple/${temple._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div className="glass-card" style={{ 
                    overflow: 'hidden', height: '450px', position: 'relative', 
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'pointer',
                    border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(30, 41, 59, 0.3)',
                    backdropFilter: 'blur(20px)'
                  }}>
                    <img src={temple.image} alt={temple.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s' }} className="temple-card-img" />
                    <div style={{ 
                      position: 'absolute', inset: 0, 
                      background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)',
                      display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '40px'
                    }}>
                      <div style={{ color: 'var(--primary)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <MapPin size={14} /> {temple.location}
                      </div>
                      <h3 style={{ fontSize: '2rem', fontWeight: '900', marginBottom: '15px', lineHeight: '1.1' }}>{temple.name}</h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'white', fontWeight: 'bold' }}>
                        Begin Pilgrimage <ChevronRight size={18} />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      <style>{`
        .glass-card:hover .temple-card-img { transform: scale(1.1); }
        .glass-card:hover { border-color: var(--primary); box-shadow: 0 20px 40px rgba(0,0,0,0.5); }
      `}</style>
    </div>
  );
};

export default Dashboard;
