// pages/OrderCompletePage.js

import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { imgSrc } from '../utils/image';
import CheckoutSteps from '../components/CheckoutSteps';

function OrderCompletePage() {
  const { state }  = useLocation();
  const navigate   = useNavigate();
  const order      = state?.order;

  if (!order) {
    return (
      <div className="container py-5 text-center">
        <h2 style={{ fontFamily: 'var(--serif)' }}>No order found</h2>
        <p style={{ color: 'var(--gray-500)' }}>You may have navigated here directly.</p>
        <Link to="/" className="btn-dark mt-3" style={{ display: 'inline-block' }}>Go Home</Link>
      </div>
    );
  }

  function getImg(item) {
    return item.image ? imgSrc(item.image) : 'https://placehold.co/72x72/f0f0ee/888?text=+';
  }

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4" style={{ fontFamily: 'var(--serif)', fontSize: '2.4rem' }}>Complete!</h1>
      <CheckoutSteps current={3} />

      <div className="done-card mt-5">
        <div style={{ fontSize: 30 }}>🎉</div>
        <p style={{ color: 'var(--gray-500)', fontSize: 13.5, marginTop: 6, marginBottom: 4 }}>Thank you!</p>
        <h2 style={{ fontFamily: 'var(--serif)', fontSize: '1.75rem', marginBottom: 24 }}>
          Your order has been received
        </h2>

        {/* Product thumbnails */}
        {order.items?.length > 0 && (
          <div className="done-imgs">
            {order.items.slice(0, 4).map(function (item, i) {
              return (
                <div key={i} className="oi-wrap">
                  <img src={getImg(item)} alt={item.name}
                    onError={function (e) { e.target.src = 'https://placehold.co/68x68/f0f0ee/888?text=+'; }} />
                  <span className="oi-qty">{item.quantity}</span>
                </div>
              );
            })}
            {order.items.length > 4 && (
              <div style={{ width: 68, height: 68, borderRadius: 7, background: 'var(--gray-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: 'var(--gray-500)', fontWeight: 600 }}>
                +{order.items.length - 4}
              </div>
            )}
          </div>
        )}

        {/* Order details */}
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 18, marginBottom: 24, textAlign: 'left' }}>
          {[
            ['Order code:', order.orderCode],
            ['Date:', new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })],
            ['Total:', '$' + Number(order.total).toFixed(2)],
            ['Payment method:', order.paymentMethod],
          ].map(function ([lbl, val]) {
            return (
              <div key={lbl} className="od-row">
                <span className="od-lbl">{lbl}</span>
                <span className="od-val">{val}</span>
              </div>
            );
          })}
        </div>

        <div className="d-flex gap-3 justify-content-center flex-wrap">
          <button className="btn-dark" style={{ minWidth: 170 }} onClick={function () { navigate('/account/orders'); }}>
            <i className="bi bi-bag me-2"></i>Purchase History
          </button>
          <Link to="/shop" className="btn-out" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <i className="bi bi-arrow-left"></i>Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderCompletePage;
