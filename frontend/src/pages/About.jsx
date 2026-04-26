import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Heart, Star } from 'lucide-react';

const About = () => {
  return (
    <div className="container" style={{ marginTop: '60px', paddingBottom: '100px' }}>
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', marginBottom: '80px' }}
      >
        <h1 style={{ fontSize: '4rem' }} className="title-gradient">Our Sacred Mission</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '20px auto' }}>
          Darshan Ease was born from a simple yet powerful vision: to bridge the gap between ancient devotion and modern convenience.
        </p>
      </motion.section>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center', marginBottom: '100px' }}>
        <div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Why We Exist</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '20px', lineHeight: '1.8' }}>
            For centuries, devotees have faced the challenges of overcrowding and long queues at sacred sites. We believe that spiritual peace should not be preceded by physical frustration.
          </p>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>
            Our platform utilizes advanced queue management algorithms and real-time data to ensure that your temple visit is as serene and structured as your prayers.
          </p>
        </div>
        <div className="glass-card" style={{ padding: '40px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <ValueCard icon={<Shield color="var(--primary)" />} title="Integrity" text="Transparent booking for everyone." />
          <ValueCard icon={<Users color="var(--primary)" />} title="Community" text="Serving millions of devotees." />
          <ValueCard icon={<Heart color="var(--primary)" />} title="Devotion" text="Built with love and respect." />
          <ValueCard icon={<Star color="var(--primary)" />} title="Excellence" text="Premium service quality." />
        </div>
      </div>
    </div>
  );
};

const ValueCard = ({ icon, title, text }) => (
  <div style={{ textAlign: 'center', padding: '20px' }}>
    <div style={{ marginBottom: '10px' }}>{icon}</div>
    <h4 style={{ marginBottom: '5px' }}>{title}</h4>
    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{text}</p>
  </div>
);

export default About;
