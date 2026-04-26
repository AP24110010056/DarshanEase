import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, LogIn, UserPlus, LayoutDashboard, LogOut, Ticket } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('userInfo'));

  const logoutHandler = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  return (
    <nav className="nav">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ width: '45px', height: '45px', borderRadius: '12px', overflow: 'hidden', border: '2px solid var(--primary)', boxShadow: '0 5px 15px rgba(255,153,51,0.3)', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img 
              src="https://images.unsplash.com/photo-1604592285668-37457feb35f4?auto=format&fit=crop&w=200&q=80" 
              alt="Sacred Logo" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }}
            />
            <div style={{ display: 'none', color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.2rem' }}>ॐ</div>
          </div>
          <span style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'white', fontFamily: "'Cinzel', serif", letterSpacing: '1px' }}>
            Darshan<span style={{ color: 'var(--primary)' }}>Ease</span>
          </span>
        </Link>

        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          {user ? (
            <>
              {user.role === 'admin' ? (
                <Link to="/admin" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <LayoutDashboard size={18} /> Admin Console
                </Link>
              ) : (
                <>
                  <Link to="/dashboard" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Home size={18} /> Home
                  </Link>
                  <Link to="/my-bookings" className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Ticket size={18} /> My Bookings
                  </Link>
                </>
              )}
              <button onClick={logoutHandler} className="btn btn-secondary" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <LogOut size={18} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
