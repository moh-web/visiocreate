// components/FlyoutCart.js - Slide-in cart drawer

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { imgSrc } from '../utils/image';

function FlyoutCart({ onClose }) {
  const { cart, removeFromCart, updateQty, subtotal } = useCart();
  const navigate = useNavigate();

  function goCheckout() { onClose(); navigate('/checkout'); }
  function goCart()     { onClose(); navigate('/cart'); }

  return (
    <>
      <div className="flyout-bg" onClick={onClose} />
      <div className="flyout-cart">

        <div className="flyout-hdr">
          <h4>Cart</h4>
          <button className="flyout-close" onClick={onClose}>×</button>
        </div>

        <div className="flyout-items">
          {cart.length === 0 ? (
            <div className="empty-state">
              <i className="bi bi-bag"></i>
              <p>Your cart is empty</p>
            </div>
          ) : (
            cart.map(function (item) {
              return (
                <div key={item.key} className="flyout-item">
                  <img src={imgSrc(item.image, item.name)}
                    alt={item.name}
                    onError={function (e) { e.target.src = 'https://placehold.co/62x62/f0f0ee/888?text=+'; }} />

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="fi-name">{item.name}</div>
                    <div className="fi-color">Color: {item.color}</div>
                    <div className="qty-ctrl" style={{ marginTop: 8, transform: 'scale(.83)', transformOrigin: 'left center' }}>
                      <button onClick={function () { updateQty(item.key, item.quantity - 1); }}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={function () { updateQty(item.key, item.quantity + 1); }}>+</button>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                    <span className="fi-price">${(item.price * item.quantity).toFixed(2)}</span>
                    <button className="fi-rm" onClick={function () { removeFromCart(item.key); }}>×</button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div className="flyout-ftr">
            <div className="flyout-tot"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flyout-grand"><span>Total</span><span>${subtotal.toFixed(2)}</span></div>
            <button className="btn-co" onClick={goCheckout}>Checkout</button>
            <button className="btn-view-cart" onClick={goCart}>View Cart</button>
          </div>
        )}
      </div>
    </>
  );
}

export default FlyoutCart;
