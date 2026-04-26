import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const FAQs = () => {
  const faqs = [
    { q: "How early should I book my darshan?", a: "We recommend booking at least 7 days in advance for popular temples like Tirumala or Kashi. However, our system allows bookings up to 14 days in advance." },
    { q: "Can I cancel my booking?", a: "Yes, you can cancel your booking up to 24 hours before your scheduled time. The refund will be processed to your original payment method within 5-7 business days." },
    { q: "What documents are required for VIP Darshan?", a: "Please carry a valid government-issued photo ID (Aadhar, Passport, or PAN) along with your digital token for verification at the temple entry." },
    { q: "Is group booking available for families?", a: "Absolutely! You can book for up to 10 members in a single transaction using our new group booking feature." },
    { q: "What should I do if I miss my time slot?", a: "Slots are strictly time-bound to manage crowds. If you miss your slot, you may need to re-book, as tokens are not valid for subsequent slots." },
  ];

  return (
    <div className="container" style={{ marginTop: '60px', paddingBottom: '100px', maxWidth: '800px' }}>
      <header style={{ textAlign: 'center', marginBottom: '60px' }}>
        <HelpCircle size={64} color="var(--primary)" style={{ marginBottom: '20px' }} />
        <h1 style={{ fontSize: '3rem' }} className="title-gradient">Frequently Asked Questions</h1>
        <p style={{ color: 'var(--text-muted)' }}>Everything you need to know about Darshan Ease.</p>
      </header>

      <div style={{ display: 'grid', gap: '20px' }}>
        {faqs.map((faq, index) => (
          <FAQItem key={index} q={faq.q} a={faq.a} />
        ))}
      </div>
    </div>
  );
};

const FAQItem = ({ q, a }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{ 
          width: '100%', padding: '25px', display: 'flex', justifyContent: 'space-between', 
          alignItems: 'center', background: 'transparent', border: 'none', color: 'white', 
          cursor: 'pointer', textAlign: 'left' 
        }}
      >
        <span style={{ fontSize: '1.1rem', fontWeight: '500' }}>{q}</span>
        {isOpen ? <Minus size={20} color="var(--primary)" /> : <Plus size={20} color="var(--primary)" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ padding: '0 25px 25px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FAQs;
