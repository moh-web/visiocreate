// pages/CartPage.js

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { imgSrc } from '../utils/image';
import CheckoutSteps from '../components/CheckoutSteps';

const SHIPPING = [
  { id: 'free',    label: 'Free shipping',    cost: 0,  display: '$0.00' },
  { id: 'express', label: 'Express shipping', cost: 15, display: '+$15.00' },
  { id: 'pickup',  label: 'Pick Up',          cost: 0,  display: 'Free' },
];
const COUPONS = { SAVE25: 25, SAVE10: 10, WELCOME: 15 };

function CartPage() {
  const { cart, removeFromCart, updateQty, subtotal } = useCart();
  const navigate = useNavigate();
  const [shipId, setShipId]           = useState('free');
  const [coupon, setCoupon]           = useState('');
  const [applied, setApplied]         = useState(null);
  const [couponErr, setCouponErr]     = useState('');

  const shipCost  = SHIPPING.find(function (s) { return s.id === shipId; })?.cost || 0;
  const discount  = applied ? (COUPONS[applied] || 0) : 0;
  const total     = Math.max(0, subtotal + shipCost - discount);

  function applyCoupon() {
    const code = coupon.trim().toUpperCase();
    if (COUPONS[code]) { setApplied(code); setCouponErr(''); setCoupon(''); }
    else setCouponErr('Invalid coupon code');
  }

  if (cart.length === 0) return (
    <div className="container py-5">
      <h1 className="text-center mb-4" style={{ fontFamily: 'var(--serif)', fontSize: '2.4rem' }}>Cart</h1>
      <CheckoutSteps current={1} />
      <div className="empty-state mt-4">
        <i className="bi bi-bag"></i>
        <h4>Your cart is empty</h4>
        <Link to="/shop" className="btn-dark mt-3" style={{ display: 'inline-block' }}>Continue Shopping</Link>
      </div>
    </div>
  );

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4" style={{ fontFamily: 'var(--serif)', fontSize: '2.4rem' }}>Cart</h1>
      <CheckoutSteps current={1} />

      <div className="row g-4 mt-1">
        <div className="col-lg-7">
          <table className="cart-table w-100">
            <thead>
              <tr>
                <th>Product</th>
                <th className="text-center">Quantity</th>
                <th className="text-end">Price</th>
                <th className="text-end">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {cart.map(function (item) {
                return (
                  <tr key={item.key}>
                    <td>
                      <div className="d-flex gap-3 align-items-start">
                        <img className="cart-img" src={imgSrc(item.image, item.name)} alt={item.name}
                          onError={function (e) { e.target.src = 'https://placehold.co/60x60/f0f0ee/888?text=+'; }} />
                        <div>
                          <div className="cart-name">{item.name}</div>
                          <div className="cart-clr">Color: {item.color}</div>
                          <button className="rm-btn" onClick={function () { removeFromCart(item.key); }}>
                            <i className="bi bi-x"></i>Remove
                          </button>
                        </div>
                      </div>
                    </td>
                    <td className="text-center">
                      <div className="qty-ctrl d-inline-flex">
                        <button onClick={function () { updateQty(item.key, item.quantity - 1); }}>−</button>
                        <span>{item.quantity}</span>
                        <button onClick={function () { updateQty(item.key, item.quantity + 1); }}>+</button>
                      </div>
                    </td>
                    <td className="text-end" style={{ fontWeight: 500, whiteSpace: 'nowrap' }}>${Number(item.price).toFixed(2)}</td>
                    <td className="text-end" style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>${(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="coupon-row">
            <h6 style={{ fontWeight: 700, marginBottom: 4 }}>Have a coupon?</h6>
            <p style={{ fontSize: 12.5, color: 'var(--gray-500)', marginBottom: 11 }}>Add your code for an instant cart discount</p>
            {applied ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', background: '#f0faf4', border: '1.5px solid #52a66a', borderRadius: 7, fontSize: 13.5 }}>
                <i className="bi bi-tag-fill" style={{ color: '#52a66a' }}></i>
                <span style={{ color: '#52a66a', fontWeight: 600 }}>{applied} – -${discount}.00 off</span>
                <button onClick={function () { setApplied(null); }} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#e05050', cursor: 'pointer', fontSize: 13 }}>Remove</button>
              </div>
            ) : (
              <>
                <div className="coupon-box">
                  <i className="bi bi-tag ms-3" style={{ color: 'var(--gray-500)', alignSelf: 'center' }}></i>
                  <input placeholder="Coupon Code (try SAVE25)"
                    value={coupon} onChange={function (e) { setCoupon(e.target.value); setCouponErr(''); }}
                    onKeyDown={function (e) { if (e.key === 'Enter') applyCoupon(); }} />
                  <button onClick={applyCoupon}>Apply</button>
                </div>
                {couponErr && <div style={{ fontSize: 12, color: '#e05050', marginTop: 5 }}>{couponErr}</div>}
              </>
            )}
          </div>
        </div>

        <div className="col-lg-4 offset-lg-1">
          <div className="cart-sum">
            <h5 style={{ fontFamily: 'var(--serif)', marginBottom: 18 }}>Cart summary</h5>
            {SHIPPING.map(function (s) {
              return (
                <div key={s.id} className={'ship-opt' + (shipId === s.id ? ' selected' : '')} onClick={function () { setShipId(s.id); }}>
                  <input type="radio" readOnly checked={shipId === s.id} onChange={function () {}} />
                  <label style={{ cursor: 'pointer' }}>
                    <span>{s.label}</span><span>{s.display}</span>
                  </label>
                </div>
              );
            })}
            <hr style={{ margin: '14px 0' }} />
            <div className="d-flex justify-content-between mb-2" style={{ fontSize: 13.5 }}><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            {discount > 0 && <div className="d-flex justify-content-between mb-2" style={{ fontSize: 13.5, color: '#52a66a' }}><span>Discount</span><span>-${discount}.00</span></div>}
            <div className="d-flex justify-content-between mb-4 pt-2" style={{ fontWeight: 700, fontSize: 16, borderTop: '1px solid var(--border)' }}><span>Total</span><span>${total.toFixed(2)}</span></div>
            <button className="btn-atc w-100" onClick={function () { navigate('/checkout', { state: { shipId, shipCost, discount, coupon: applied, total } }); }}>Checkout</button>
            <Link to="/shop" style={{ display: 'block', textAlign: 'center', marginTop: 12, fontSize: 13, color: 'var(--gray-500)' }}>← Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
