// pages/CheckoutPage.js

import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { imgSrc } from '../utils/image';
import API from '../utils/api';
import CheckoutSteps from '../components/CheckoutSteps';

const COUNTRIES = ['United States','Canada','United Kingdom','Australia','Germany','France','Vietnam','Egypt','Other'];

function CheckoutPage() {
  const { cart, subtotal, clearCart } = useCart();
  const { user }      = useAuth();
  const { showToast } = useToast();
  const navigate      = useNavigate();
  const location      = useLocation();
  const { shipId = 'free', shipCost = 0, discount = 0, coupon = '', total = subtotal } = location.state || {};

  const [form, setForm] = useState({
    firstName: user?.firstName || '', lastName: user?.lastName || '',
    phone: '', email: user?.email || '',
    street: user?.address?.street || '', country: user?.address?.country || '',
    city: user?.address?.city || '', state: user?.address?.state || '', zipCode: user?.address?.zipCode || '',
    paymentMethod: 'Credit Card', cardNumber: '', expDate: '', cvc: '',
  });
  const [loading, setLoading] = useState(false);

  function set(k, v) { setForm(function (p) { return { ...p, [k]: v }; }); }

  if (cart.length === 0) return (
    <div className="container py-5 text-center">
      <h2 style={{ fontFamily: 'var(--serif)' }}>Your cart is empty</h2>
      <Link to="/shop" className="btn-dark mt-3" style={{ display: 'inline-block' }}>Shop Now</Link>
    </div>
  );

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.street || !form.country || !form.city) { showToast('Fill in all shipping fields', 'error'); return; }
    setLoading(true);
    try {
      const { data } = await API.post('/orders', {
        items: cart.map(function (i) { return { product: i._id, name: i.name, image: i.image, color: i.color, price: i.price, quantity: i.quantity }; }),
        contactInfo: { firstName: form.firstName, lastName: form.lastName, phone: form.phone, email: form.email },
        shippingAddress: { street: form.street, country: form.country, city: form.city, state: form.state, zipCode: form.zipCode },
        paymentMethod: form.paymentMethod,
        shippingMethod: shipId, shippingCost: shipCost,
        subtotal, discount, couponCode: coupon, total,
      });
      clearCart();
      navigate('/order-complete', { state: { order: data } });
    } catch (err) { showToast(err.response?.data?.message || 'Order failed', 'error'); }
    setLoading(false);
  }

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4" style={{ fontFamily: 'var(--serif)', fontSize: '2.4rem' }}>Check Out</h1>
      <CheckoutSteps current={2} />

      <form onSubmit={handleSubmit}>
        <div className="row g-4 mt-1">
          <div className="col-lg-7">
            {/* Contact */}
            <div className="co-card">
              <h5>Contact Information</h5>
              <div className="row g-3">
                //
                <div className="col-6"><label className="field-lbl">First Name</label><input className="vc-input" value={form.firstName} onChange={function (e) { set('firstName', e.target.value); }} required /></div>
                <div className="col-6"><label className="field-lbl">Last Name</label><input className="vc-input" value={form.lastName} onChange={function (e) { set('lastName', e.target.value); }} required /></div>
                <div className="col-12"><label className="field-lbl">Phone Number</label><input className="vc-input" value={form.phone} onChange={function (e) { set('phone', e.target.value); }} /></div>
                <div className="col-12"><label className="field-lbl">Email Address</label><input className="vc-input" type="email" value={form.email} onChange={function (e) { set('email', e.target.value); }} required /></div>
              </div>
            </div>

            {/* Shipping */}
            <div className="co-card">
              <h5>Shipping Address</h5>
              <div className="row g-3">
                <div className="col-12"><label className="field-lbl">Street Address *</label><input className="vc-input" placeholder="Street Address" value={form.street} onChange={function (e) { set('street', e.target.value); }} required /></div>
                <div className="col-12">
                  <label className="field-lbl">Country *</label>
                  <select className="vc-select" value={form.country} onChange={function (e) { set('country', e.target.value); }} required>
                    <option value="">Select Country</option>
                    {COUNTRIES.map(function (c) { return <option key={c}>{c}</option>; })}
                  </select>
                </div>
                <div className="col-12"><label className="field-lbl">Town / City *</label><input className="vc-input" placeholder="Town / City" value={form.city} onChange={function (e) { set('city', e.target.value); }} required /></div>
                <div className="col-6"><label className="field-lbl">State</label><input className="vc-input" placeholder="State" value={form.state} onChange={function (e) { set('state', e.target.value); }} /></div>
                <div className="col-6"><label className="field-lbl">Zip Code</label><input className="vc-input" placeholder="Zip Code" value={form.zipCode} onChange={function (e) { set('zipCode', e.target.value); }} /></div>
              </div>
            </div>

            {/* Payment */}
            <div className="co-card">
              <h5>Payment Method</h5>
              {['Credit Card','PayPal'].map(function (pm) {
                return (
                  <div key={pm} className={'pay-opt' + (form.paymentMethod === pm ? ' selected' : '')} onClick={function () { set('paymentMethod', pm); }}>
                    <input type="radio" readOnly checked={form.paymentMethod === pm} onChange={function () {}} />
                    <span style={{ flex: 1, fontSize: 13.5 }}>{pm === 'Credit Card' ? 'Pay by Card Credit' : 'PayPal'}</span>
                    <i className={'bi ' + (pm === 'Credit Card' ? 'bi-credit-card' : 'bi-paypal')}></i>
                  </div>
                );
              })}
              {form.paymentMethod === 'Credit Card' && (
                <div className="row g-3 mt-2">
                  <div className="col-12"><label className="field-lbl">Card Number</label><input className="vc-input" placeholder="1234 1234 1234 1234" value={form.cardNumber} onChange={function (e) { set('cardNumber', e.target.value); }} /></div>
                  <div className="col-6"><label className="field-lbl">Expiration Date</label><input className="vc-input" placeholder="MM/YY" value={form.expDate} onChange={function (e) { set('expDate', e.target.value); }} /></div>
                  <div className="col-6"><label className="field-lbl">CVC</label><input className="vc-input" placeholder="CVC" value={form.cvc} onChange={function (e) { set('cvc', e.target.value); }} /></div>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-lg-4 offset-lg-1">
            <div className="cart-sum" style={{ position: 'sticky', top: 80 }}>
              <h5 style={{ fontFamily: 'var(--serif)', marginBottom: 18 }}>Order Summary</h5>
              <div style={{ maxHeight: 270, overflowY: 'auto', marginBottom: 16 }}>
                {cart.map(function (item) {
                  return (
                    <div key={item.key} className="d-flex gap-3 align-items-center mb-3">
                      <div style={{ position: 'relative', flexShrink: 0 }}>
                        <img src={imgSrc(item.image, item.name)} alt={item.name}
                          style={{ width: 50, height: 50, objectFit: 'contain', borderRadius: 7, background: 'var(--gray-100)', padding: 4 }}
                          onError={function (e) { e.target.src = 'https://placehold.co/50x50/f0f0ee/888?text=+'; }} />
                        <span style={{ position: 'absolute', top: -5, right: -5, background: 'var(--dark)', color: '#fff', borderRadius: '50%', width: 17, height: 17, fontSize: 9, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{item.quantity}</span>
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</div>
                        <div style={{ fontSize: 11.5, color: 'var(--gray-500)' }}>Color: {item.color}</div>
                      </div>
                      <span style={{ fontWeight: 600, fontSize: 13, flexShrink: 0 }}>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>
              {coupon && <div className="d-flex justify-content-between mb-2" style={{ fontSize: 13, color: '#52a66a' }}><span>{coupon}</span><span>-${discount}.00</span></div>}
              <hr style={{ margin: '10px 0' }} />
              <div className="d-flex justify-content-between mb-1" style={{ fontSize: 13.5 }}><span>Shipping</span><span style={{ color: shipCost === 0 ? '#52a66a' : 'inherit' }}>{shipCost === 0 ? 'Free' : '$' + shipCost.toFixed(2)}</span></div>
              <div className="d-flex justify-content-between mb-1" style={{ fontSize: 13.5 }}><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="d-flex justify-content-between mb-4 pt-2" style={{ fontWeight: 700, fontSize: 16, borderTop: '1px solid var(--border)' }}><span>Total</span><span>${total.toFixed(2)}</span></div>
              <button type="submit" className="btn-place" disabled={loading}>
                {loading ? <><span className="spinner-border spinner-border-sm me-2"></span>Placing…</> : 'Place Order'}
              </button>
              <Link to="/cart" style={{ display: 'block', textAlign: 'center', marginTop: 12, fontSize: 13, color: 'var(--gray-500)' }}>← Back to Cart</Link>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default CheckoutPage;
