import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="container" style={{ marginTop: '60px', paddingBottom: '100px' }}>
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h1 style={{ fontSize: '3.5rem' }} className="title-gradient">Contact Us</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>We are here to assist you in your spiritual journey.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '50px' }}>
        <div className="glass-card" style={{ padding: '40px' }}>
          <h2 style={{ marginBottom: '30px' }}>Get in Touch</h2>
          
          <ContactDetail icon={<Mail size={20} color="var(--primary)" />} title="Email Us" text="support@darshanease.com" />
          <ContactDetail icon={<Phone size={20} color="var(--primary)" />} title="Call Us" text="+91 1800 123 4567" />
          <ContactDetail icon={<MapPin size={20} color="var(--primary)" />} title="Visit Us" text="123 Spiritual Way, Varanasi, UP" />
          
          <div style={{ marginTop: '40px', padding: '20px', background: 'var(--glass)', borderRadius: '12px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            <strong>Support Hours:</strong><br />
            Monday - Sunday<br />
            04:00 AM - 11:00 PM
          </div>
        </div>

        <div className="glass-card" style={{ padding: '40px' }}>
          <form>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
              <div>
                <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Name</label>
                <input type="text" placeholder="Your Name" />
              </div>
              <div>
                <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Email</label>
                <input type="email" placeholder="Your Email" />
              </div>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Subject</label>
              <input type="text" placeholder="How can we help?" />
            </div>
            <div style={{ marginBottom: '30px' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Message</label>
              <textarea 
                style={{ 
                  width: '100%', padding: '12px', background: 'var(--glass)', 
                  border: '1px solid var(--glass-border)', borderRadius: '12px', 
                  color: 'white', minHeight: '150px', resize: 'vertical' 
                }}
                placeholder="Type your message here..."
              ></textarea>
            </div>
            <button type="button" className="btn btn-primary" style={{ width: '100%', padding: '15px' }}>
              <Send size={18} /> Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

const ContactDetail = ({ icon, title, text }) => (
  <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
    <div style={{ background: 'var(--glass)', padding: '10px', borderRadius: '10px' }}>{icon}</div>
    <div>
      <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{title}</h4>
      <p style={{ fontWeight: '500' }}>{text}</p>
    </div>
  </div>
);

export default Contact;
