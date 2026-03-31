// components/Navbar.js

import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import FlyoutCart from './FlyoutCart';

function Navbar() {
  const { user, logout }                           = useAuth();
  const { cartCount, flyoutOpen, setFlyoutOpen }   = useCart();
  const navigate = useNavigate();

  const [showAnn, setShowAnn]       = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ]       = useState('');
  const [ddOpen, setDdOpen]         = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);
  const ddRef = useRef(null);

  // Close dropdown on outside click
  useEffect(function () {
    function handler(e) {
      if (ddRef.current && !ddRef.current.contains(e.target)) setDdOpen(false);
    }
    document.addEventListener('mousedown', handler);
    return function () { document.removeEventListener('mousedown', handler); };
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    if (searchQ.trim()) {
      navigate('/shop?search=' + encodeURIComponent(searchQ));
      setSearchOpen(false);
      setSearchQ('');
    }
  }

  function handleLogout() {
    logout();
    setDdOpen(false);
    navigate('/');
  }

  const navLinkClass = function ({ isActive }) { return 'nav-link' + (isActive ? ' active' : ''); };

  return (
    <>
      {showAnn && (
        <div className="ann-bar">
          <i className="bi bi-envelope me-2"></i>
          <strong>30% off storewide — Limited time!</strong>
          <Link to="/shop"> Shop Now →</Link>
          <button className="ann-close" onClick={function () { setShowAnn(false); }}>×</button>
        </div>
      )}

      <nav className="vc-nav">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between">

            <Link to="/" className="brand">VisioCreate</Link>

            {/* Desktop nav links */}
            <div className="d-none d-md-flex align-items-center">
              <NavLink to="/"       className={navLinkClass} end>Home</NavLink>
              <NavLink to="/shop"   className={navLinkClass}>Shop</NavLink>
              <NavLink to="/shop?featured=true" className="nav-link">Product</NavLink>
              <NavLink to="/contact" className={navLinkClass}>Contact Us</NavLink>
            </div>

            {/* Right icons */}
            <div className="d-flex align-items-center gap-1">

              {/* Search */}
              {searchOpen ? (
                <form onSubmit={handleSearch} className="d-flex align-items-center">
                  <input autoFocus value={searchQ}
                    onChange={function (e) { setSearchQ(e.target.value); }}
                    placeholder="Search…"
                    style={{ border: 'none', borderBottom: '1.5px solid #ccc', outline: 'none', padding: '4px 8px', fontSize: 13, width: 150, fontFamily: 'var(--sans)' }} />
                  <button type="button" onClick={function () { setSearchOpen(false); }}
                    style={{ background: 'none', border: 'none', fontSize: 18, color: '#888', padding: '0 4px' }}>×</button>
                </form>
              ) : (
                <button className="icon-btn" onClick={function () { setSearchOpen(true); }}>
                  <i className="bi bi-search"></i>
                </button>
              )}

              {/* User dropdown */}
              {user ? (
                <div ref={ddRef} style={{ position: 'relative' }}>
                  <button className="icon-btn" onClick={function () { setDdOpen(!ddOpen); }}>
                    <i className="bi bi-person-circle"></i>
                  </button>
                  {ddOpen && (
                    <div style={{ position: 'absolute', right: 0, top: 'calc(100% + 8px)', background: '#fff', border: '1px solid var(--border)', borderRadius: 10, boxShadow: '0 8px 24px rgba(0,0,0,.1)', minWidth: 178, zIndex: 2000, overflow: 'hidden' }}>
                      <div style={{ padding: '12px 15px', borderBottom: '1px solid var(--border)', fontSize: 12.5, color: 'var(--gray-500)' }}>
                        <strong style={{ color: 'var(--dark)', display: 'block' }}>{user.firstName} {user.lastName}</strong>
                        {user.email}
                      </div>
                      {[
                        { to: '/account',          label: 'My Account', icon: 'bi-person' },
                        { to: '/account/orders',   label: 'My Orders',  icon: 'bi-bag' },
                        { to: '/account/wishlist', label: 'Wishlist',   icon: 'bi-heart' },
                      ].map(function (item) {
                        return (
                          <Link key={item.to} to={item.to}
                            onClick={function () { setDdOpen(false); }}
                            style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '10px 15px', fontSize: 13.5, color: 'var(--dark)' }}
                            onMouseEnter={function (e) { e.currentTarget.style.background = 'var(--gray-100)'; }}
                            onMouseLeave={function (e) { e.currentTarget.style.background = 'transparent'; }}>
                            <i className={'bi ' + item.icon}></i>{item.label}
                          </Link>
                        );
                      })}
                      <div style={{ borderTop: '1px solid var(--border)' }}>
                        <button onClick={handleLogout}
                          style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '10px 15px', fontSize: 13.5, color: '#e05050', background: 'none', border: 'none', width: '100%', fontFamily: 'var(--sans)' }}
                          onMouseEnter={function (e) { e.currentTarget.style.background = '#fff5f5'; }}
                          onMouseLeave={function (e) { e.currentTarget.style.background = 'transparent'; }}>
                          <i className="bi bi-box-arrow-right"></i>Log Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/signin"><button className="icon-btn"><i className="bi bi-person"></i></button></Link>
              )}

              {/* Cart */}
              <button className="icon-btn" style={{ position: 'relative' }} onClick={function () { setFlyoutOpen(true); }}>
                <i className="bi bi-bag"></i>
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </button>

              {/* Mobile hamburger */}
              <button className="icon-btn d-md-none" onClick={function () { setMenuOpen(!menuOpen); }}>
                <i className={'bi ' + (menuOpen ? 'bi-x-lg' : 'bi-list')} style={{ fontSize: 20 }}></i>
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {menuOpen && (
            <div style={{ borderTop: '1px solid var(--border)', marginTop: 12, paddingTop: 8, paddingBottom: 8 }}>
              {[{ to: '/', label: 'Home', end: true }, { to: '/shop', label: 'Shop' }, { to: '/contact', label: 'Contact Us' }].map(function (item) {
                return (
                  <NavLink key={item.to} to={item.to} end={item.end}
                    onClick={function () { setMenuOpen(false); }}
                    className={function ({ isActive }) { return 'nav-link d-block' + (isActive ? ' active' : ''); }}
                    style={{ padding: '10px 0' }}>
                    {item.label}
                  </NavLink>
                );
              })}
            </div>
          )}
        </div>
      </nav>

      {flyoutOpen && <FlyoutCart onClose={function () { setFlyoutOpen(false); }} />}
    </>
  );
}

export default Navbar;
