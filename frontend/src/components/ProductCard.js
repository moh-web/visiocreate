// components/ProductCard.js

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { imgSrc } from '../utils/image';
import Stars from './Stars';

function ProductCard({ product }) {
  const navigate    = useNavigate();
  const { addToCart }  = useCart();
  const { showToast }  = useToast();

  const src = imgSrc(product.images?.[0], product.name);

  function handleClick() { navigate('/product/' + product._id); }

  function handleAddToCart(e) {
    e.stopPropagation();
    addToCart(product);
    showToast(product.name + ' added to cart');
  }

  return (
    <div className="prod-card" onClick={handleClick}>
      <div className="img-wrap">
        {/* Badges */}
        <div style={{ position: 'absolute', top: 10, left: 10, zIndex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {product.isNew     && <span className="badge badge-new">NEW</span>}
          {product.discount > 0 && <span className="badge badge-disc">-{product.discount}%</span>}
        </div>

        <img src={src} alt={product.name}
          onError={function (e) { e.target.src = 'https://placehold.co/300x300/f0f0ee/888?text=+'; }} />

        <div className="atc-overlay" onClick={handleAddToCart}>
          Add to cart
        </div>

        <button className="wish-btn" onClick={function (e) { e.stopPropagation(); }}>
          <i className="bi bi-heart"></i>
        </button>
      </div>

      <div className="card-info">
        <Stars rating={product.rating} />
        <div className="prod-name">{product.name}</div>
        <div>
          <span className="prod-price">${Number(product.price).toFixed(2)}</span>
          {product.originalPrice && (
            <span className="prod-orig">${Number(product.originalPrice).toFixed(2)}</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
