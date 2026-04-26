import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Calendar, Clock, Ticket, CheckCircle, Download, MapPin } from 'lucide-react';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('http://localhost:5000/api/bookings/mybookings', config);
      setBookings(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ marginTop: '40px', paddingBottom: '100px' }}>
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: '50px' }}
      >
        <h1 style={{ fontSize: '3rem' }} className="title-gradient">My Spiritual Journey</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>View and manage all your confirmed darshan bookings.</p>
      </motion.header>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '100px' }}>Loading your bookings...</div>
      ) : bookings.length === 0 ? (
        <div className="glass-card" style={{ padding: '80px', textAlign: 'center' }}>
          <Ticket size={64} color="var(--primary)" style={{ marginBottom: '20px', opacity: 0.5 }} />
          <h3>No bookings found</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>You haven't booked any darshan yet. Start your journey from the dashboard!</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '30px' }}>
          {bookings.map((booking, index) => (
            <motion.div 
              key={booking._id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card" 
              style={{ 
                padding: '30px', 
                borderLeft: `6px solid ${booking.slotId?.type === 'VIP' ? '#FFD700' : 'var(--primary)'}`,
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'var(--primary)', opacity: 0.05, borderRadius: '50%' }}></div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '25px' }}>
                <div>
                  <div style={{ 
                    fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', 
                    color: 'var(--primary)', marginBottom: '5px' 
                  }}>
                    {booking.slotId?.type} DARSHAN
                  </div>
                  <h3 style={{ fontSize: '1.4rem' }}>{booking.slotId?.templeId?.name}</h3>
                </div>
                <div style={{ 
                  background: 'rgba(16, 185, 129, 0.2)', color: 'var(--success)', 
                  padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600',
                  display: 'flex', alignItems: 'center', gap: '5px'
                }}>
                  <CheckCircle size={14} /> Confirmed
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <Calendar size={16} /> {new Date(booking.slotId?.date).toLocaleDateString('en-US', { dateStyle: 'full' })}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Clock size={16} /> {booking.slotId?.startTime} - {booking.slotId?.endTime}
                  </div>
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <MapPin size={16} /> {booking.slotId?.templeId?.location}
                  </div>
                  <div style={{ marginTop: '5px', fontWeight: 'bold' }}>
                    Devotees: {booking.numberOfDevotees}
                  </div>
                  <div style={{ fontWeight: 'bold', color: 'var(--text-light)' }}>
                    Token: {booking.tokenNumber}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--glass-border)', paddingTop: '20px' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                  {booking.slotId?.price === 0 ? 'FREE' : `₹${booking.slotId?.price}`}
                </div>
                <button 
                  onClick={() => window.print()} 
                  className="btn btn-secondary" 
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                >
                  <Download size={16} /> Print/Save Token
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
