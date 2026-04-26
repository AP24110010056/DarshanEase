import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, Users, Calendar, Trash2, CheckCircle, Clock, 
  MapPin, LayoutDashboard, Settings, List, Image as ImageIcon,
  ChevronRight, Edit3, Save, X, TrendingUp, DollarSign, Activity, RefreshCcw, AlertTriangle
} from 'lucide-react';

// Use 127.0.0.1 instead of localhost for reliability
const API_BASE = 'http://127.0.0.1:5000/api';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [temples, setTemples] = useState([]);
  const [slots, setSlots] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filtering & Forms
  const [selectedTempleFilter, setSelectedTempleFilter] = useState('all');
  const [templeForm, setTempleForm] = useState({ name: '', location: '', description: '', image: '' });
  const [slotForm, setSlotForm] = useState({ templeId: '', date: '', startTime: '', endTime: '', type: 'Normal', price: 0, maxVisitors: 50 });
  const [editingTemple, setEditingTemple] = useState(null);

  const user = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      window.location.href = '/';
      return;
    }
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      
      // Parallel fetch with error handling
      const responses = await Promise.allSettled([
        axios.get(`${API_BASE}/temples`),
        axios.get(`${API_BASE}/slots`, config),
        axios.get(`${API_BASE}/bookings`, config)
      ]);

      const [templesRes, slotsRes, bookingsRes] = responses;

      if (templesRes.status === 'fulfilled') setTemples(templesRes.value.data);
      else console.error('Temple Fetch Failed:', templesRes.reason);

      if (slotsRes.status === 'fulfilled') setSlots(slotsRes.value.data);
      else console.error('Slots Fetch Failed:', slotsRes.reason);

      if (bookingsRes.status === 'fulfilled') setBookings(bookingsRes.value.data);
      else {
        console.error('Bookings Fetch Failed:', bookingsRes.reason);
        setError(`Bookings API Error: ${bookingsRes.reason.message}`);
      }

      if (templesRes.status === 'fulfilled' && templesRes.value.data.length > 0) {
        setSlotForm(prev => ({ ...prev, templeId: templesRes.value.data[0]._id }));
      }

      if (responses.some(r => r.status === 'rejected')) {
        setError('Partial data load failure. Please check your connection.');
      }
    } catch (err) {
      setError('Critical system connection failure.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTemple = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post(`${API_BASE}/temples`, templeForm, config);
      alert('Temple Successfully Registered!');
      setTempleForm({ name: '', location: '', description: '', image: '' });
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  const handleUpdateTemple = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.put(`${API_BASE}/temples/${editingTemple._id}`, editingTemple, config);
      alert('Changes Saved Successfully!');
      setEditingTemple(null);
      fetchData();
    } catch (err) {
      alert('Update failed');
    }
  };

  const handleDeleteTemple = async (id) => {
    if (window.confirm('IRREVERSIBLE ACTION: Delete this temple and all related data?')) {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        await axios.delete(`${API_BASE}/temples/${id}`, config);
        fetchData();
      } catch (err) {
        alert('Deletion failed');
      }
    }
  };

  const handleCreateSlot = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post(`${API_BASE}/slots`, slotForm, config);
      alert('Darshan Slot Added!');
      setSlotForm({ ...slotForm, date: '', startTime: '', endTime: '' });
      fetchData();
    } catch (err) {
      alert('Slot creation failed');
    }
  };

  const totalRevenue = bookings.reduce((acc, curr) => acc + (curr.slotId?.price || 0) * (curr.numberOfDevotees || 1), 0);
  const totalVisitors = bookings.reduce((acc, curr) => acc + (curr.numberOfDevotees || 0), 0);

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 80px)', background: '#0f172a', color: 'white', fontFamily: "'Inter', sans-serif" }}>
      {/* Sidebar Redesign */}
      <div style={{ width: '280px', background: '#1e293b', borderRight: '1px solid rgba(255,255,255,0.05)', padding: '40px 20px', position: 'fixed', height: '100vh', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '50px', padding: '0 10px' }}>
          <div style={{ background: 'linear-gradient(135deg, #FF9933, #FFCC33)', padding: '10px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(255, 153, 51, 0.3)' }}>
            <LayoutDashboard size={24} color="white" />
          </div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: '800', letterSpacing: '1px' }}>ADMIN</h2>
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <SidebarItem icon={<Activity size={20} />} label="System Overview" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
          <SidebarItem icon={<MapPin size={20} />} label="Manage Temples" active={activeTab === 'temples'} onClick={() => setActiveTab('temples')} />
          <SidebarItem icon={<Calendar size={20} />} label="Darshan Slots" active={activeTab === 'slots'} onClick={() => setActiveTab('slots')} />
          <SidebarItem icon={<List size={20} />} label="Booking Logs" active={activeTab === 'bookings'} onClick={() => setActiveTab('bookings')} />
        </nav>

        <div style={{ position: 'absolute', bottom: '120px', left: '20px', right: '20px' }}>
          {error && (
            <div style={{ padding: '15px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', borderRadius: '12px', color: '#ef4444', fontSize: '0.8rem', display: 'flex', gap: '10px', alignItems: 'center' }}>
              <AlertTriangle size={16} /> {error}
            </div>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div style={{ marginLeft: '280px', flex: 1, padding: '60px', maxWidth: '1400px' }}>
        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}><RefreshCcw size={40} color="var(--primary)" /></motion.div>
            <p style={{ color: 'var(--text-muted)' }}>Connecting to Sacred Servers...</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div key="overview" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '50px' }}>
                  <div>
                    <h1 style={{ fontSize: '2.5rem' }} className="title-gradient">Executive Summary</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '5px' }}>Last Data Sync: {new Date().toLocaleTimeString()}</p>
                  </div>
                  <button onClick={fetchData} className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <RefreshCcw size={18} /> Refresh Dashboard
                  </button>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '25px', marginBottom: '60px' }}>
                  <StatCard label="Total Revenue" value={`₹${totalRevenue}`} icon={<DollarSign color="#10b981" />} color="#10b981" />
                  <StatCard label="Temples" value={temples.length} icon={<MapPin color="var(--primary)" />} color="var(--primary)" />
                  <StatCard label="Active Slots" value={slots.length} icon={<Calendar color="#6366f1" />} color="#6366f1" />
                  <StatCard label="Total Devotees" value={totalVisitors} icon={<Users color="#f59e0b" />} color="#f59e0b" />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px' }}>
                  <div className="glass-card" style={{ padding: '35px' }}>
                    <h3 style={{ fontSize: '1.4rem', marginBottom: '30px' }}>Temple Popularity</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                      {temples.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No data available yet.</p> : temples.slice(0, 5).map((t, i) => {
                        const tBookings = bookings.filter(b => b.slotId?.templeId?._id === t._id || b.slotId?.templeId === t._id).length;
                        return (
                          <div key={t._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px', background: 'rgba(255,255,255,0.02)', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</div>
                              <div>
                                <div style={{ fontWeight: 'bold' }}>{t.name}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t.location}</div>
                              </div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                              <div style={{ fontWeight: 'bold', color: 'var(--primary)' }}>{tBookings} Bookings</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="glass-card" style={{ padding: '35px' }}>
                    <h3 style={{ fontSize: '1.4rem', marginBottom: '30px' }}>Quick Controls</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                      <QuickActionButton icon={<Plus size={20} />} label="New Temple" onClick={() => setActiveTab('temples')} />
                      <QuickActionButton icon={<Calendar size={20} />} label="New Slot" onClick={() => setActiveTab('slots')} />
                      <QuickActionButton icon={<RefreshCcw size={20} />} label="Force Sync" onClick={fetchData} />
                      <div style={{ marginTop: '20px', padding: '20px', background: 'rgba(255,153,51,0.05)', borderRadius: '14px', border: '1px solid rgba(255,153,51,0.1)' }}>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>System is currently connected to <b>{API_BASE}</b>. All actions are logged and encrypted.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'temples' && (
              <motion.div key="temples" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '40px' }} className="title-gradient">Temple Management</h1>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '40px' }}>
                  <div className="glass-card" style={{ padding: '35px', height: 'fit-content' }}>
                    <h3 style={{ marginBottom: '30px' }}>{editingTemple ? 'Edit Temple' : 'Register Temple'}</h3>
                    <form onSubmit={editingTemple ? handleUpdateTemple : handleCreateTemple} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                      <input type="text" placeholder="Temple Name" className="admin-input" value={editingTemple ? editingTemple.name : templeForm.name} onChange={(e) => editingTemple ? setEditingTemple({...editingTemple, name: e.target.value}) : setTempleForm({...templeForm, name: e.target.value})} required />
                      <input type="text" placeholder="Location" className="admin-input" value={editingTemple ? editingTemple.location : templeForm.location} onChange={(e) => editingTemple ? setEditingTemple({...editingTemple, location: e.target.value}) : setTempleForm({...templeForm, location: e.target.value})} required />
                      <input type="text" placeholder="Image URL" className="admin-input" value={editingTemple ? editingTemple.image : templeForm.image} onChange={(e) => editingTemple ? setEditingTemple({...editingTemple, image: e.target.value}) : setTempleForm({...templeForm, image: e.target.value})} required />
                      <textarea placeholder="Temple Description" rows="5" className="admin-input" value={editingTemple ? editingTemple.description : templeForm.description} onChange={(e) => editingTemple ? setEditingTemple({...editingTemple, description: e.target.value}) : setTempleForm({...templeForm, description: e.target.value})} required></textarea>
                      <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                        <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>{editingTemple ? 'Apply Changes' : 'Add Temple'}</button>
                        {editingTemple && <button onClick={() => setEditingTemple(null)} className="btn btn-secondary">Cancel</button>}
                      </div>
                    </form>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '25px' }}>
                    {temples.map(t => (
                      <div key={t._id} className="glass-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <img src={t.image} alt={t.name} style={{ width: '100%', height: '180px', borderRadius: '16px', objectFit: 'cover' }} />
                        <div>
                          <h4 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>{t.name}</h4>
                          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}><MapPin size={16} /> {t.location}</p>
                        </div>
                        <div style={{ display: 'flex', gap: '12px' }}>
                          <button onClick={() => setEditingTemple(t)} className="btn btn-secondary" style={{ flex: 1, padding: '12px' }}>Edit</button>
                          <button onClick={() => handleDeleteTemple(t._id)} className="btn btn-secondary" style={{ color: 'var(--error)', padding: '12px' }}><Trash2 size={20} /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'slots' && (
              <motion.div key="slots" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '40px' }} className="title-gradient">Divine Scheduling</h1>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '40px' }}>
                  <div className="glass-card" style={{ padding: '35px', height: 'fit-content' }}>
                    <h3 style={{ marginBottom: '30px' }}>New Darshan Slot</h3>
                    <form onSubmit={handleCreateSlot} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                      <select className="admin-input" value={slotForm.templeId} onChange={(e) => setSlotForm({...slotForm, templeId: e.target.value})} required>
                        {temples.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
                      </select>
                      <input type="date" className="admin-input" value={slotForm.date} onChange={(e) => setSlotForm({...slotForm, date: e.target.value})} required />
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                        <input type="text" placeholder="Start (08:00 AM)" className="admin-input" value={slotForm.startTime} onChange={(e) => setSlotForm({...slotForm, startTime: e.target.value})} required />
                        <input type="text" placeholder="End (10:00 AM)" className="admin-input" value={slotForm.endTime} onChange={(e) => setSlotForm({...slotForm, endTime: e.target.value})} required />
                      </div>
                      <select className="admin-input" value={slotForm.type} onChange={(e) => setSlotForm({...slotForm, type: e.target.value})}>
                        <option value="Normal">Normal Darshan</option>
                        <option value="Special">Special Darshan</option>
                        <option value="VIP">VIP Darshan</option>
                      </select>
                      <input type="number" placeholder="Price (₹)" className="admin-input" value={slotForm.price} onChange={(e) => setSlotForm({...slotForm, price: e.target.value})} required />
                      <input type="number" placeholder="Max Visitors" className="admin-input" value={slotForm.maxVisitors} onChange={(e) => setSlotForm({...slotForm, maxVisitors: e.target.value})} required />
                      <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }}>Create Slot</button>
                    </form>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
                    {slots.slice(0, 15).map(s => (
                      <div key={s._id} className="glass-card" style={{ padding: '25px', borderLeft: `6px solid ${s.type === 'VIP' ? '#f59e0b' : (s.type === 'Special' ? '#6366f1' : 'var(--primary)')}`, transition: 'transform 0.3s' }}>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '10px' }}>{s.templeId?.name || 'Temple'}</h4>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}><Calendar size={14} /> {new Date(s.date).toLocaleDateString()}</p>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '5px' }}><Clock size={14} /> {s.startTime}</p>
                        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>₹{s.price}</span>
                          <span style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.05)', padding: '4px 10px', borderRadius: '8px' }}>{s.type}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'bookings' && (
              <motion.div key="bookings" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '40px' }} className="title-gradient">Devotee Logs</h1>
                <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: 'rgba(255,255,255,0.03)' }}>
                      <tr style={{ textAlign: 'left' }}>
                        <th style={{ padding: '25px' }}>Devotee Name</th>
                        <th style={{ padding: '25px' }}>Temple</th>
                        <th style={{ padding: '25px' }}>Status</th>
                        <th style={{ padding: '25px' }}>Token ID</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.length === 0 ? <tr><td colSpan="4" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No bookings recorded in the system.</td></tr> : bookings.map(b => (
                        <tr key={b._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'background 0.3s' }}>
                          <td style={{ padding: '25px' }}>
                            <div style={{ fontWeight: '600' }}>{b.userId?.name || 'Devotee'}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{b.userId?.email}</div>
                          </td>
                          <td style={{ padding: '25px' }}>{b.slotId?.templeId?.name || 'N/A'}</td>
                          <td style={{ padding: '25px' }}><span style={{ color: '#10b981', fontSize: '0.9rem', fontWeight: '500' }}>{b.status.toUpperCase()}</span></td>
                          <td style={{ padding: '25px' }}><code style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{b.tokenNumber}</code></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

      <style>{`
        .admin-input { background: #1e293b; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 14px 20px; color: white; width: 100%; outline: none; transition: border-color 0.3s; font-size: 0.95rem; }
        .admin-input:focus { border-color: var(--primary); }
        .btn { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
        .btn:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(0,0,0,0.2); }
      `}</style>
    </div>
  );
};

const SidebarItem = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '18px 25px', width: '100%', background: active ? 'linear-gradient(90deg, rgba(255,153,51,0.15) 0%, transparent 100%)' : 'transparent', border: 'none', borderLeft: active ? '4px solid var(--primary)' : '4px solid transparent', color: active ? 'var(--primary)' : 'var(--text-muted)', cursor: 'pointer', transition: 'all 0.3s', textAlign: 'left', fontWeight: active ? '700' : '500' }}>
    {icon} <span style={{ fontSize: '1rem' }}>{label}</span>
  </button>
);

const StatCard = ({ label, value, icon, color }) => (
  <div className="glass-card" style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '15px', borderBottom: `4px solid ${color}` }}>
    <div style={{ width: '50px', height: '50px', borderRadius: '15px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</div>
    <div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', letterSpacing: '0.5px' }}>{label}</p>
      <h4 style={{ fontSize: '1.8rem', fontWeight: '800' }}>{value}</h4>
    </div>
  </div>
);

const QuickActionButton = ({ icon, label, onClick }) => (
  <button onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '18px 25px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', color: 'white', cursor: 'pointer', width: '100%', transition: 'all 0.3s' }}>
    {icon} <span style={{ fontSize: '1rem', fontWeight: '500' }}>{label}</span>
  </button>
);

export default AdminDashboard;
