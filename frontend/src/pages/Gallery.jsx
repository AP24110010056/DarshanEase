import React from 'react';
import { motion } from 'framer-motion';
import { Image as ImageIcon, MapPin, Search } from 'lucide-react';

const Gallery = () => {
  const images = [
    { url: "https://images.unsplash.com/photo-1544860707-c352cc5a92e3?auto=format&fit=crop&q=80&w=800", title: "Temple at Dusk", location: "Varanasi" },
    { url: "https://images.unsplash.com/photo-1603511451551-789a4491761d?auto=format&fit=crop&q=80&w=800", title: "Evening Aarti", location: "Rishikesh" },
    { url: "https://images.unsplash.com/photo-1512341689857-198e7e2f3ca8?auto=format&fit=crop&q=80&w=800", title: "Architecture Detail", location: "Madurai" },
    { url: "https://images.unsplash.com/photo-1564507592333-c60657eaa0ae?auto=format&fit=crop&q=80&w=800", title: "Sacred Ghats", location: "Haridwar" },
    { url: "https://images.unsplash.com/photo-1518671611121-02bea090a14a?auto=format&fit=crop&q=80&w=800", title: "Peaceful Courtyard", location: "Puri" },
    { url: "https://images.unsplash.com/photo-1620055276329-c000d603a1d9?auto=format&fit=crop&q=80&w=800", title: "Morning Prayer", location: "Kedarnath" },
  ];

  return (
    <div className="container" style={{ marginTop: '40px', paddingBottom: '100px' }}>
      <header style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 style={{ fontSize: '3.5rem' }} className="title-gradient">Divine Gallery</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>A visual journey through the most sacred sites in the world.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '30px' }}>
        {images.map((img, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="glass-card"
            style={{ overflow: 'hidden', cursor: 'pointer' }}
          >
            <div style={{ position: 'relative', height: '250px' }}>
              <img src={img.url} alt={img.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }}></div>
              <div style={{ position: 'absolute', bottom: '20px', left: '20px' }}>
                <h3 style={{ fontSize: '1.2rem' }}>{img.title}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem', opacity: 0.8 }}>
                  <MapPin size={12} /> {img.location}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
