import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, Clock, CheckCircle, ChevronLeft, MapPin, 
  BookOpen, Users, ShieldCheck, Ticket, Info, 
  Sun, Moon, Sparkles, Heart, AlertCircle, Compass, Star
} from 'lucide-react';

// Sub-components defined ABOVE to avoid TDZ issues
const StatItem = ({ icon, label }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.05)', padding: '10px 20px', borderRadius: '15px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.05)', fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)' }}>
    {icon} {label}
  </div>
);

const RitualCard = ({ time, ritual, desc }) => (
  <div style={{ padding: '25px', background: 'rgba(255,255,255,0.03)', borderRadius: '25px', border: '1px solid rgba(255,255,255,0.05)', transition: 'all 0.3s' }}>
    <div style={{ color: 'var(--primary)', fontWeight: 'bold', marginBottom: '5px' }}>{time}</div>
    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '8px' }}>{ritual}</div>
    <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', lineHeight: '1.4' }}>{desc}</p>
  </div>
);

const TimingRow = ({ label, time }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0' }}>
    <span style={{ color: 'rgba(255,255,255,0.5)' }}>{label}</span>
    <span style={{ fontWeight: 'bold' }}>{time}</span>
  </div>
);

const TempleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [temple, setTemple] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [lastBooking, setLastBooking] = useState(null);
  const [devotees, setDevotees] = useState(1);
  const [isBooking, setIsBooking] = useState(false);

  const user = JSON.parse(localStorage.getItem('userInfo') || '{}');

  useEffect(() => {
    fetchTempleDetails();
  }, [id]);

  useEffect(() => {
    if (temple) {
      fetchSlots(temple._id, selectedDate);
    }
  }, [temple, selectedDate]);

  const fetchTempleDetails = async () => {
    try {
      const { data } = await axios.get('http://127.0.0.1:5000/api/temples');
      const found = data.find(t => t._id === id);
      if (found) {
        setTemple(found);
      } else {
        console.error('Temple not found:', id);
      }
    } catch (err) {
      console.error('Error fetching temple:', err);
    }
  };

  const fetchSlots = async (templeId, date) => {
    setLoading(true);
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get(`http://127.0.0.1:5000/api/slots?templeId=${templeId}&date=${date}`, config);
      setSlots(data);
    } catch (err) {
      console.error('Error fetching slots:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    if (!selectedSlot) return;
    setIsBooking(true);
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.post('http://127.0.0.1:5000/api/bookings', { slotId: selectedSlot._id, numberOfDevotees: devotees }, config);
      setLastBooking(data);
      fetchSlots(temple._id, selectedDate);
    } catch (err) {
      alert(err.response?.data?.message || 'Booking failed');
    } finally {
      setIsBooking(false);
    }
  };

  const dates = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d.toISOString().split('T')[0];
  });

  if (!temple) return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
      <h2>Loading Sacred Details...</h2>
      <p style={{ opacity: 0.5 }}>Checking divine archives for ID: {id}</p>
      <button onClick={() => navigate('/dashboard')} style={{ marginTop: '20px', color: 'var(--primary)', background: 'none', border: '1px solid var(--primary)', padding: '10px 20px', borderRadius: '10px', cursor: 'pointer' }}>Back to Dashboard</button>
    </div>
  );

  return (
    <div style={{ background: 'transparent', minHeight: '100vh', color: 'white', paddingBottom: '100px' }}>
      {/* Cinematic Hero */}
      <section style={{ position: 'relative', height: '600px', overflow: 'hidden' }}>
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          style={{ 
            position: 'absolute', inset: 0, 
            background: `linear-gradient(to bottom, rgba(10,10,10,0.1), rgba(10,10,10,1)), url(${temple.image})`,
            backgroundSize: 'cover', backgroundPosition: 'center'
          }}
        />
        <div className="container" style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingBottom: '80px' }}>
          <button onClick={() => navigate(-1)} style={{ position: 'absolute', top: '40px', left: '20px', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '12px', borderRadius: '50%', cursor: 'pointer', backdropFilter: 'blur(10px)' }}>
            <ChevronLeft size={24} />
          </button>
          <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--primary)', marginBottom: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '3px' }}>
              <MapPin size={20} /> {temple.location}
            </div>
            <h1 style={{ fontSize: '4.5rem', fontWeight: '900', letterSpacing: '-3px', marginBottom: '15px' }}>{temple.name}</h1>
            <div style={{ display: 'flex', gap: '20px' }}>
              <StatItem icon={<Star size={18} />} label="4.9 Rating" />
              <StatItem icon={<Users size={18} />} label="1M+ Devotees" />
            </div>
          </motion.div>
        </div>
      </section>

      <main className="container" style={{ marginTop: '40px' }}>
        {/* Booking Engine */}
        <section style={{ background: 'rgba(30, 41, 59, 0.4)', backdropFilter: 'blur(30px)', borderRadius: '40px', padding: '50px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '60px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800' }}>Divine Reservation</h2>
            <input 
              type="date" 
              value={selectedDate} 
              onChange={(e) => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '15px 25px', borderRadius: '20px' }}
            />
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px' }}>Opening Divine Gates...</div>
          ) : slots.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px' }}>No slots found for this date.</div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '25px' }}>
              {slots.map(slot => (
                <motion.div key={slot._id} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '30px', padding: '30px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                    <div style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>{slot.startTime}</div>
                    <div style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{slot.type}</div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--primary)' }}>₹{slot.price}</div>
                    <button onClick={() => setSelectedSlot(slot)} className="btn btn-primary">Book</button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Info Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px' }}>
          <section style={{ padding: '50px', background: 'rgba(30, 41, 59, 0.4)', borderRadius: '40px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h3 style={{ fontSize: '2.5rem', marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '15px' }}>
              <BookOpen size={30} color="var(--primary)" /> The Sacred Chronicle
            </h3>
            <p style={{ fontSize: '1.2rem', lineHeight: '2', color: 'rgba(255,255,255,0.8)', whiteSpace: 'pre-line' }}>{temple.description}</p>
          </section>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <section style={{ padding: '30px', background: 'rgba(30, 41, 59, 0.4)', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <h4 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}><Sun size={20} color="var(--primary)" /> Temple Hours</h4>
              <TimingRow label="Morning" time="05:00 AM - 12:30 PM" />
              <TimingRow label="Evening" time="04:00 PM - 09:30 PM" />
            </section>
            <section style={{ padding: '30px', background: 'rgba(30, 41, 59, 0.4)', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <h4 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}><AlertCircle size={20} color="var(--primary)" /> Guidelines</h4>
              <ul style={{ paddingLeft: '20px', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                <li>Traditional dress code mandatory.</li>
                <li>No electronic gadgets allowed.</li>
                <li>Maintain sacred silence.</li>
              </ul>
            </section>
          </aside>
        </div>
      </main>

      {/* Booking Dialog */}
      <AnimatePresence>
        {selectedSlot && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedSlot(null)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(20px)' }} />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} style={{ background: '#111', width: '100%', maxWidth: '500px', borderRadius: '40px', padding: '50px', position: 'relative', border: '1px solid rgba(255,255,255,0.1)' }}>
              {lastBooking ? (
                <div style={{ textAlign: 'center' }}>
                  <CheckCircle size={60} color="#10b981" style={{ marginBottom: '20px' }} />
                  <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Confirmed</h2>
                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '30px', borderRadius: '20px', border: '2px dashed var(--primary)', marginBottom: '30px' }}>
                    <div style={{ fontSize: '3rem', fontWeight: '900' }}>{lastBooking.tokenNumber}</div>
                  </div>
                  <button onClick={() => { setSelectedSlot(null); setLastBooking(null); }} className="btn btn-primary" style={{ width: '100%' }}>Close</button>
                </div>
              ) : (
                <>
                  <h2 style={{ fontSize: '2rem', marginBottom: '30px' }}>Confirm Reservation</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '30px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Temple</span><span style={{ fontWeight: 'bold' }}>{temple.name}</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Type</span><span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{selectedSlot.type}</span></div>
                  </div>
                  <div style={{ display: 'flex', gap: '15px' }}>
                    <button onClick={handleBooking} disabled={isBooking} className="btn btn-primary" style={{ flex: 1 }}>{isBooking ? 'Registering...' : 'Confirm'}</button>
                    <button onClick={() => setSelectedSlot(null)} className="btn btn-secondary">Cancel</button>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        ::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};

export default TempleDetails;
