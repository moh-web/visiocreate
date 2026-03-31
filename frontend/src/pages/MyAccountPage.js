// pages/MyAccountPage.js

import React, { useState, useEffect } from 'react';
import { NavLink, useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { imgSrc } from '../utils/image';
import API from '../utils/api';

// ---- Account Details section ----
function AccountDetails() {
  const { user, updateUser } = useAuth();
  const { showToast }        = useToast();

  const [firstName,   setFN]   = useState(user?.firstName   || '');
  const [lastName,    setLN]   = useState(user?.lastName    || '');
  const [displayName, setDN]   = useState(user?.displayName || '');
  const [email,       setEM]   = useState(user?.email       || '');
  const [saving, setSaving]    = useState(false);

  const [oldPw, setOldPw]     = useState('');
  const [newPw, setNewPw]     = useState('');
  const [repPw, setRepPw]     = useState('');
  const [pwSaving, setPwSaving] = useState(false);

  async function saveProfile(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await API.put('/users/profile', { firstName, lastName, displayName, email });
      updateUser(data);
      showToast('Profile updated!');
    } catch (err) { showToast(err.response?.data?.message || 'Error', 'error'); }
    setSaving(false);
  }

  async function changePw(e) {
    e.preventDefault();
    if (newPw !== repPw) { showToast('Passwords do not match', 'error'); return; }
    if (newPw.length < 6) { showToast('Min 6 characters', 'error'); return; }
    setPwSaving(true);
    try {
      await API.put('/users/change-password', { oldPassword: oldPw, newPassword: newPw });
      showToast('Password changed!');
      setOldPw(''); setNewPw(''); setRepPw('');
    } catch (err) { showToast(err.response?.data?.message || 'Error', 'error'); }
    setPwSaving(false);
  }

  return (
    <div>
      <h4 style={{ fontFamily: 'var(--serif)', marginBottom: 26 }}>Account Details</h4>
      <form onSubmit={saveProfile}>
        <div className="row g-3 mb-3">
          <div className="col-md-6"><label className="field-lbl">First Name *</label><input className="vc-input" value={firstName} onChange={function (e) { setFN(e.target.value); }} required /></div>
          <div className="col-md-6"><label className="field-lbl">Last Name *</label><input className="vc-input" value={lastName} onChange={function (e) { setLN(e.target.value); }} required /></div>
        </div>
        <div className="mb-3">
          <label className="field-lbl">Display Name *</label>
          <input className="vc-input" value={displayName} onChange={function (e) { setDN(e.target.value); }} placeholder="How your name appears in reviews" />
          <div style={{ fontSize: 11, color: 'var(--gray-500)', marginTop: 4 }}>This will be how your name will be displayed in the account section and in reviews</div>
        </div>
        <div className="mb-4"><label className="field-lbl">Email *</label><input className="vc-input" type="email" value={email} onChange={function (e) { setEM(e.target.value); }} required /></div>
        <button type="submit" className="btn-dark" disabled={saving}>
          {saving ? <span className="spinner-border spinner-border-sm me-2"></span> : null}Save changes
        </button>
      </form>

      <hr style={{ margin: '34px 0' }} />

      <h4 style={{ fontFamily: 'var(--serif)', marginBottom: 26 }}>Password</h4>
      <form onSubmit={changePw}>
        <div className="mb-3"><label className="field-lbl">Old Password</label><input className="vc-input" type="password" placeholder="Old password" value={oldPw} onChange={function (e) { setOldPw(e.target.value); }} required /></div>
        <div className="mb-3"><label className="field-lbl">New Password</label><input className="vc-input" type="password" placeholder="New password" value={newPw} onChange={function (e) { setNewPw(e.target.value); }} required /></div>
        <div className="mb-4"><label className="field-lbl">Repeat New Password</label><input className="vc-input" type="password" placeholder="Repeat new password" value={repPw} onChange={function (e) { setRepPw(e.target.value); }} required /></div>
        <button type="submit" className="btn-dark" disabled={pwSaving}>
          {pwSaving ? <span className="spinner-border spinner-border-sm me-2"></span> : null}Save changes
        </button>
      </form>
    </div>
  );
}

// ---- Address section ----
function AddressSection() {
  const { user, updateUser } = useAuth();
  const { showToast }        = useToast();

  const [street,  setStreet]  = useState(user?.address?.street  || '');
  const [city,    setCity]    = useState(user?.address?.city    || '');
  const [state,   setState]   = useState(user?.address?.state   || '');
  const [zipCode, setZip]     = useState(user?.address?.zipCode || '');
  const [country, setCountry] = useState(user?.address?.country || '');
  const [saving, setSaving]   = useState(false);

  const COUNTRIES = ['United States','Canada','United Kingdom','Australia','Germany','France','Vietnam','Egypt','Other'];

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await API.put('/users/profile', { address: { street, city, state, zipCode, country } });
      updateUser(data);
      showToast('Address saved!');
    } catch { showToast('Error saving address', 'error'); }
    setSaving(false);
  }

  return (
    <div>
      <h4 style={{ fontFamily: 'var(--serif)', marginBottom: 26 }}>My Address</h4>
      <form onSubmit={save}>
        <div className="mb-3"><label className="field-lbl">Street Address</label><input className="vc-input" placeholder="123 Main Street" value={street} onChange={function (e) { setStreet(e.target.value); }} /></div>
        <div className="row g-3 mb-3">
          <div className="col-md-6"><label className="field-lbl">City</label><input className="vc-input" placeholder="City" value={city} onChange={function (e) { setCity(e.target.value); }} /></div>
          <div className="col-md-6"><label className="field-lbl">State</label><input className="vc-input" placeholder="State" value={state} onChange={function (e) { setState(e.target.value); }} /></div>
        </div>
        <div className="row g-3 mb-4">
          <div className="col-md-6"><label className="field-lbl">Zip Code</label><input className="vc-input" placeholder="Zip Code" value={zipCode} onChange={function (e) { setZip(e.target.value); }} /></div>
          <div className="col-md-6">
            <label className="field-lbl">Country</label>
            <select className="vc-select" value={country} onChange={function (e) { setCountry(e.target.value); }}>
              <option value="">Select Country</option>
              {COUNTRIES.map(function (c) { return <option key={c}>{c}</option>; })}
            </select>
          </div>
        </div>
        <button type="submit" className="btn-dark" disabled={saving}>
          {saving ? <span className="spinner-border spinner-border-sm me-2"></span> : null}Save Address
        </button>
      </form>
    </div>
  );
}

// ---- Orders section ----
function OrdersSection() {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(function () {
    API.get('/orders/my')
      .then(function (res) { setOrders(res.data); })
      .catch(function () {})
      .finally(function () { setLoading(false); });
  }, []);

  function statusColor(s) {
    if (s === 'delivered') return '#10b981';
    if (s === 'cancelled') return '#ef4444';
    if (s === 'shipped')   return '#8b5cf6';
    if (s === 'processing') return '#3b82f6';
    return '#888';
  }

  if (loading) return <div className="d-flex justify-content-center py-5"><div className="spinner-border"></div></div>;

  return (
    <div>
      <h4 style={{ fontFamily: 'var(--serif)', marginBottom: 26 }}>My Orders</h4>
      {orders.length === 0 ? (
        <div className="empty-state"><i className="bi bi-bag-x"></i><p>No orders yet</p></div>
      ) : (
        orders.map(function (order) {
          return (
            <div key={order._id} style={{ border: '1px solid var(--border)', borderRadius: 12, padding: 20, marginBottom: 14 }}>
              <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14.5 }}>{order.orderCode}</div>
                  <div style={{ fontSize: 12, color: 'var(--gray-500)', marginTop: 2 }}>
                    {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </div>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <span style={{ fontSize: 12, fontWeight: 600, color: statusColor(order.status), background: statusColor(order.status) + '20', padding: '3px 10px', borderRadius: 20, textTransform: 'capitalize' }}>
                    {order.status}
                  </span>
                  <span style={{ fontWeight: 700 }}>${order.total?.toFixed(2)}</span>
                </div>
              </div>
              <div className="d-flex gap-2 flex-wrap">
                {order.items?.slice(0, 4).map(function (item, i) {
                  return (
                    <div key={i} style={{ position: 'relative' }}>
                      <img src={item.image ? imgSrc(item.image) : 'https://placehold.co/50x50/f0f0ee/888?text=+'}
                        alt={item.name}
                        style={{ width: 50, height: 50, objectFit: 'contain', borderRadius: 7, background: 'var(--gray-100)', padding: 4 }}
                        onError={function (e) { e.target.src = 'https://placehold.co/50x50/f0f0ee/888?text=+'; }} />
                      <span style={{ position: 'absolute', top: -5, right: -5, background: 'var(--dark)', color: '#fff', borderRadius: '50%', width: 17, height: 17, fontSize: 9, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{item.quantity}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

// ---- Wishlist section ----
function WishlistSection() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading]   = useState(true);
  const { showToast }           = useToast();
  const navigate                = useNavigate();

  useEffect(function () {
    API.get('/users/wishlist')
      .then(function (res) { setWishlist(res.data); })
      .catch(function () {})
      .finally(function () { setLoading(false); });
  }, []);

  async function removeItem(pid) {
    try {
      await API.post('/users/wishlist/' + pid);
      setWishlist(function (prev) { return prev.filter(function (p) { return p._id !== pid; }); });
      showToast('Removed from wishlist');
    } catch { showToast('Error', 'error'); }
  }

  if (loading) return <div className="d-flex justify-content-center py-5"><div className="spinner-border"></div></div>;

  return (
    <div>
      <h4 style={{ fontFamily: 'var(--serif)', marginBottom: 26 }}>My Wishlist ({wishlist.length})</h4>
      {wishlist.length === 0 ? (
        <div className="empty-state"><i className="bi bi-heart"></i><p>Your wishlist is empty</p><button className="btn-dark mt-2" onClick={function () { navigate('/shop'); }}>Explore Products</button></div>
      ) : (
        <div className="row g-3">
          {wishlist.map(function (p) {
            return (
              <div key={p._id} className="col-6 col-md-4">
                <div style={{ position: 'relative' }}>
                  <div className="prod-card" onClick={function () { navigate('/product/' + p._id); }}>
                    <div className="img-wrap">
                      <img src={imgSrc(p.images?.[0], p.name)} alt={p.name}
                        onError={function (e) { e.target.src = 'https://placehold.co/200x200/f0f0ee/888?text=+'; }} />
                    </div>
                    <div className="card-info">
                      <div className="prod-name">{p.name}</div>
                      <span className="prod-price">${Number(p.price).toFixed(2)}</span>
                    </div>
                  </div>
                  <button onClick={function (e) { e.stopPropagation(); removeItem(p._id); }}
                    style={{ position: 'absolute', top: 8, right: 8, background: '#fff', border: 'none', borderRadius: '50%', width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,.1)', color: '#e05050' }}>
                    <i className="bi bi-heart-fill" style={{ fontSize: 12 }}></i>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ---- Main Account Page ----
const NAV = [
  { section: 'account',  path: '/account',          label: 'Account',  icon: 'bi-person',  end: true },
  { section: 'address',  path: '/account/address',  label: 'Address',  icon: 'bi-geo-alt' },
  { section: 'orders',   path: '/account/orders',   label: 'Orders',   icon: 'bi-bag' },
  { section: 'wishlist', path: '/account/wishlist', label: 'Wishlist', icon: 'bi-heart' },
];

function MyAccountPage() {
  const { user, logout } = useAuth();
  const navigate         = useNavigate();
  const { section }      = useParams();
  const current          = section || 'account';

  if (!user) { navigate('/signin', { state: { from: { pathname: '/account' } } }); return null; }

  const avatarSrc = user.avatar
    ? imgSrc(user.avatar)
    : 'https://ui-avatars.com/api/?name=' + encodeURIComponent(user.firstName + ' ' + user.lastName) + '&background=e0e0de&color=666&size=72&bold=true';

  function renderSection() {
    if (current === 'orders')   return <OrdersSection />;
    if (current === 'wishlist') return <WishlistSection />;
    if (current === 'address')  return <AddressSection />;
    return <AccountDetails />;
  }

  return (
    <div className="container py-5">
      <h1 className="text-center mb-5" style={{ fontFamily: 'var(--serif)', fontSize: '2.4rem' }}>My Account</h1>

      <div className="row g-4">
        {/* Sidebar */}
        <div className="col-md-3">
          <div className="acc-sidebar">
            <div className="text-center mb-3">
              <img src={avatarSrc} alt={user.firstName} className="acc-avatar"
                onError={function (e) { e.target.src = 'https://placehold.co/72x72/e0e0de/666?text=' + user.firstName[0]; }} />
              <div style={{ fontWeight: 600, fontSize: 14.5, marginTop: 10 }}>{user.firstName} {user.lastName}</div>
              <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>{user.email}</div>
            </div>

            <ul className="acc-nav">
              {NAV.map(function (item) {
                return (
                  <li key={item.path}>
                    <NavLink to={item.path} end={item.end}
                      className={function ({ isActive }) { return isActive ? 'active' : ''; }}>
                      <i className={'bi ' + item.icon}></i>{item.label}
                    </NavLink>
                  </li>
                );
              })}
              <li>
                <button onClick={function () { logout(); navigate('/'); }}
                  style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '9px 11px', borderRadius: 7, fontSize: 13.5, color: '#e05050', background: 'none', border: 'none', width: '100%', fontFamily: 'var(--sans)', cursor: 'pointer', marginTop: 4 }}>
                  <i className="bi bi-box-arrow-right"></i>Log Out
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Content */}
        <div className="col-md-9">
          <div className="acc-content">
            {renderSection()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyAccountPage;
