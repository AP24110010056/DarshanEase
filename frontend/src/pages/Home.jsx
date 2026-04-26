import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const user = JSON.parse(localStorage.getItem('userInfo'));

  return (
    <div style={{ minHeight: '100vh', background: 'radial-gradient(circle at top right, #1e293b, #0f172a)' }}>
      {/* Hero Section */}
      <div style={{ 
        position: 'relative', height: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'url("https://images.unsplash.com/photo-1514222134-b57cbb8ce073?q=80&w=2000") center/cover no-repeat',
        marginBottom: '100px'
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(15, 23, 42, 0.4), #0f172a)' }}></div>
        
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span style={{ 
              color: 'var(--primary)', fontWeight: '600', letterSpacing: '4px', textTransform: 'uppercase', 
              fontSize: '0.9rem', marginBottom: '20px', display: 'block' 
            }}>
              The Future of Divine Visits
            </span>
            <h1 style={{ fontSize: '5rem', fontWeight: '800', lineHeight: '1.1', marginBottom: '30px' }} className="title-gradient">
              Darshan Ease
            </h1>
            <p style={{ fontSize: '1.4rem', color: '#CBD5E1', maxWidth: '800px', margin: '0 auto 50px', fontWeight: '300' }}>
              Experience spiritual serenity without the chaos. Our intelligent platform ensures your temple visit is as peaceful as your prayers.
            </p>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
              {user ? (
                <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="btn btn-primary" style={{ padding: '18px 40px', fontSize: '1.2rem' }}>
                  Enter Sanctuary <ArrowRight size={24} />
                </Link>
              ) : (
                <>
                  <Link to="/register" className="btn btn-primary" style={{ padding: '18px 40px', fontSize: '1.2rem' }}>
                    Start Your Journey
                  </Link>
                  <Link to="/login" className="btn btn-secondary" style={{ padding: '18px 40px', fontSize: '1.2rem' }}>
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <section className="container" style={{ marginTop: '100px', paddingBottom: '100px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 style={{ fontSize: '3rem', marginBottom: '30px' }} className="title-gradient">Ancient Tradition, <br/> Modern Convenience</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '30px' }}>
              Darshan Ease bridges the gap between centuries-old spiritual traditions and modern digital efficiency. We empower devotees to plan their visits with precision, ensuring that the sanctity of the darshan is preserved without the stress of overcrowding.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
              <div>
                <h4 style={{ color: 'var(--primary)', fontSize: '1.5rem', marginBottom: '10px' }}>10+</h4>
                <p style={{ color: 'var(--text-muted)' }}>Famous Temples Integrated</p>
              </div>
              <div>
                <h4 style={{ color: 'var(--primary)', fontSize: '1.5rem', marginBottom: '10px' }}>24/7</h4>
                <p style={{ color: 'var(---text-muted)' }}>Real-time Slot Booking</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{ position: 'relative' }}
          >
            <img 
              src="https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=1200" 
              alt="Temple Architecture" 
              style={{ width: '100%', borderRadius: '30px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }} 
            />
            <div style={{ position: 'absolute', bottom: '-30px', right: '-30px', width: '250px', height: '250px', borderRadius: '30px', overflow: 'hidden', border: '10px solid var(--bg-dark)' }}>
              <img 
                src="https://images.unsplash.com/photo-1588096383061-6cc99555139c?auto=format&fit=crop&q=80&w=800" 
                alt="Sacred Site" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container">
        {/* Features Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', marginBottom: '120px' }}>
          <FeatureCard 
            icon={<Calendar size={40} color="var(--primary)" />}
            title="Instant Slot Booking"
            description="Book your preferred darshan time in seconds. No more physical queues or long wait times."
          />
          <FeatureCard 
            icon={<Users size={40} color="var(--primary)" />}
            title="Smart Crowd Flow"
            description="Real-time capacity management ensuring safety and comfort for every devotee."
          />
          <FeatureCard 
            icon={<ShieldCheck size={40} color="var(--primary)" />}
            title="Verified Tokens"
            description="Digital, secure tokens for easy entry. Fast-track your spiritual experience."
          />
        </div>

        {/* Vision Section */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="glass-card" 
          style={{ padding: '80px', textAlign: 'center', marginBottom: '120px', position: 'relative', overflow: 'hidden' }}
        >
          <div style={{ position: 'absolute', top: '-50%', left: '-20%', width: '300px', height: '300px', background: 'var(--primary)', filter: 'blur(150px)', opacity: 0.1 }}></div>
          
          <h2 style={{ fontSize: '3rem', marginBottom: '30px' }}>Redefining the Pilgrimage</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '900px', margin: '0 auto 60px' }}>
            We combine ancient traditions with modern technology to provide a seamless interface between devotees and divinity. Join thousands who have transformed their temple visits.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '60px', flexWrap: 'wrap' }}>
            <Stat value="14 Days" label="Pre-booking Range" />
            <Stat value="10+" label="Famous Temples" />
            <Stat value="3 Tiers" label="Normal, Special, VIP" />
          </div>
        </motion.section>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="glass-card" 
    style={{ padding: '40px' }}
  >
    <div style={{ marginBottom: '20px' }}>{icon}</div>
    <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>{title}</h3>
    <p style={{ color: 'var(--text-muted)' }}>{description}</p>
  </motion.div>
);

const Stat = ({ value, label }) => (
  <div>
    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>{value}</div>
    <div style={{ color: 'var(--text-muted)' }}>{label}</div>
  </div>
);

export default Home;
