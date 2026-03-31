// pages/ProductPage.js

import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import API from '../utils/api';
import { imgSrc } from '../utils/image';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Stars from '../components/Stars';
import Newsletter from '../components/Newsletter';

// Countdown timer component
function Countdown() {
  const [t, setT] = useState({ d: 2, h: 12, m: 45, s: 5 });
  useEffect(function () {
    const timer = setInterval(function () {
      setT(function (prev) {
        let { d, h, m, s } = prev;
        s--; if (s < 0) { s = 59; m--; } if (m < 0) { m = 59; h--; } if (h < 0) { h = 23; d = Math.max(0, d - 1); }
        return { d, h, m, s };
      });
    }, 1000);
    return function () { clearInterval(timer); };
  }, []);
  return (
    <div className="countdown">
      {[['d','Days'],['h','Hours'],['m','Minutes'],['s','Seconds']].map(function ([k, lbl]) {
        return (
          <div key={k} className="cd-unit">
            <span className="cd-num">{String(t[k]).padStart(2,'0')}</span>
            <span className="cd-lbl">{lbl}</span>
          </div>
        );
      })}
    </div>
  );
}

function ProductPage() {
  const { id }        = useParams();
  const navigate      = useNavigate();
  const { addToCart } = useCart();
  const { user }      = useAuth();
  const { showToast } = useToast();

  const [product, setProduct]     = useState(null);
  const [loading, setLoading]     = useState(true);
  const [selImg, setSelImg]       = useState(0);
  const [selColor, setSelColor]   = useState(0);
  const [qty, setQty]             = useState(1);
  const [activeTab, setActiveTab] = useState('reviews');
  const [wishlisted, setWishlisted] = useState(false);
  const [showForm, setShowForm]   = useState(false);
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText]     = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function fetchProduct() {
    try {
      const { data } = await API.get('/products/' + id);
      setProduct(data);
    } catch { navigate('/shop'); }
    setLoading(false);
  }

  useEffect(function () { setLoading(true); fetchProduct(); }, [id]); // eslint-disable-line

  async function handleAddReview(e) {
    e.preventDefault();
    if (!user) { showToast('Please sign in to review', 'error'); navigate('/signin'); return; }
    setSubmitting(true);
    try {
      await API.post('/products/' + id + '/reviews', { rating: revRating, comment: revText });
      showToast('Review submitted!');
      setRevText(''); setShowForm(false);
      await fetchProduct();
    } catch (err) { showToast(err.response?.data?.message || 'Error', 'error'); }
    setSubmitting(false);
  }

  if (loading) return <div className="d-flex justify-content-center py-5"><div className="spinner-border"></div></div>;
  if (!product) return null;

  const src = function (i) { return imgSrc(product.images?.[i], product.name); };

  return (
    <div>
      <div className="container py-4">
        {/* Breadcrumb */}
        <div className="bc-nav">
          <Link to="/">Home</Link> › <Link to="/shop">Shop</Link> › <Link to={'/shop?category=' + encodeURIComponent(product.category)}>{product.category}</Link> › <span>{product.name}</span>
        </div>

        <div className="row g-4 g-lg-5">
          {/* Gallery */}
          <div className="col-md-5">
            <div className="main-img">
              <img src={src(selImg)} alt={product.name}
                onError={function (e) { e.target.src = 'https://placehold.co/480x480/f0f0ee/888?text=+'; }} />
            </div>
            {product.images?.length > 1 && (
              <div className="thumbs">
                {product.images.map(function (img, i) {
                  return (
                    <div key={i} className={'thumb' + (selImg === i ? ' active' : '')} onClick={function () { setSelImg(i); }}>
                      <img src={imgSrc(img, product.name)} alt="" />
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="col-md-7">
            <div className="prod-detail">
              <div className="rating-row">
                <Stars rating={product.rating} />
                <span className="cnt">{product.numReviews} Reviews</span>
              </div>
              <h1>{product.name}</h1>
              <div className="price-row">
                <span className="price-big">${Number(product.price).toFixed(2)}</span>
                {product.originalPrice && <span className="price-old">${Number(product.originalPrice).toFixed(2)}</span>}
              </div>
              <p style={{ fontSize: 13.5, color: '#555', lineHeight: 1.7, marginBottom: 18 }}>{product.description}</p>

              {product.originalPrice && (
                <div style={{ marginBottom: 18 }}>
                  <div style={{ fontSize: 13, color: 'var(--gray-500)', marginBottom: 8, fontWeight: 500 }}>Offer expires in:</div>
                  <Countdown />
                </div>
              )}

              {product.measurements && (
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--gray-500)', marginBottom: 4 }}>Measurements</div>
                  <div style={{ fontSize: 13.5 }}>{product.measurements}</div>
                </div>
              )}

              {product.colors?.length > 0 && (
                <div style={{ marginBottom: 18 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--gray-500)', marginBottom: 6 }}>Choose Color →</div>
                  <div style={{ fontSize: 13.5, marginBottom: 10, fontWeight: 500 }}>{product.colors[selColor]?.name}</div>
                  <div className="color-swatches">
                    {product.colors.map(function (c, i) {
                      return (
                        <div key={i} className={'c-swatch' + (selColor === i ? ' active' : '')}
                          onClick={function () { setSelColor(i); }} title={c.name}>
                          {c.image
                            ? <img src={imgSrc(c.image, c.name)} alt={c.name} />
                            : <div style={{ width: '100%', height: '100%', background: c.hex || '#ddd', borderRadius: 5 }}></div>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="d-flex flex-wrap gap-3 align-items-center mb-3">
                <div className="qty-ctrl">
                  <button onClick={function () { setQty(function (q) { return Math.max(1, q - 1); }); }}>−</button>
                  <span>{qty}</span>
                  <button onClick={function () { setQty(function (q) { return q + 1; }); }}>+</button>
                </div>
                <button className={'btn-wish' + (wishlisted ? ' active' : '')} onClick={function () { setWishlisted(!wishlisted); }}>
                  <i className={'bi ' + (wishlisted ? 'bi-heart-fill' : 'bi-heart')}></i>
                  {wishlisted ? 'Wishlisted' : 'Wishlist'}
                </button>
              </div>

              <button className="btn-atc mb-4" onClick={function () { addToCart(product, product.colors?.[selColor], qty); showToast(product.name + ' added to cart'); }}>
                <i className="bi bi-bag-plus me-2"></i>Add to Cart
              </button>

              <div style={{ fontSize: 12, color: 'var(--gray-500)', display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                <span><strong style={{ color: 'var(--dark)' }}>SKU:</strong> {product.sku || 'N/A'}</span>
                <span><strong style={{ color: 'var(--dark)' }}>Category:</strong> {product.category}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ marginTop: 48 }}>
          <div className="tab-btns">
            {[['additionalInfo','Additional Info'],['questions','Questions'],['reviews','Reviews']].map(function ([k, lbl]) {
              return <button key={k} className={'tab-btn' + (activeTab === k ? ' active' : '')} onClick={function () { setActiveTab(k); }}>{lbl}</button>;
            })}
          </div>

          <div style={{ paddingTop: 24 }}>
            {activeTab === 'additionalInfo' && (
              <table style={{ fontSize: 13.5, width: '100%', maxWidth: 460 }}>
                <tbody>
                  {[['Measurements', product.measurements || 'N/A'],['Category', product.category],['SKU', product.sku || 'N/A'],['Stock', product.stock + ' units']].map(function ([l, v]) {
                    return <tr key={l} style={{ borderBottom: '1px solid var(--border)' }}><td style={{ padding: '10px 16px 10px 0', fontWeight: 600, width: 140 }}>{l}</td><td style={{ padding: '10px 0', color: '#555' }}>{v}</td></tr>;
                  })}
                </tbody>
              </table>
            )}

            {activeTab === 'questions' && (
              <div className="empty-state"><i className="bi bi-question-circle"></i><p>No questions yet.</p></div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                  <div>
                    <Stars rating={product.rating} size="lg" />
                    <div style={{ fontSize: 12.5, color: 'var(--gray-500)', marginTop: 3 }}>
                      {product.numReviews} Reviews · {product.name}
                    </div>
                  </div>
                  <button className="btn-dark" onClick={function () { setShowForm(!showForm); }}>Write Review</button>
                </div>

                {showForm && user && (
                  <form onSubmit={handleAddReview} style={{ background: 'var(--gray-100)', borderRadius: 12, padding: 20, marginBottom: 24 }}>
                    <div className="d-flex gap-1 mb-3">
                      {[1,2,3,4,5].map(function (r) {
                        return <button key={r} type="button" onClick={function () { setRevRating(r); }}
                          style={{ background: 'none', border: 'none', fontSize: 22, color: r <= revRating ? 'var(--accent)' : '#ccc', padding: 0 }}>
                          <i className="bi bi-star-fill"></i>
                        </button>;
                      })}
                    </div>
                    <textarea className="vc-input mb-3" rows={4} placeholder="Share your experience…"
                      value={revText} onChange={function (e) { setRevText(e.target.value); }} required
                      style={{ resize: 'vertical' }}></textarea>
                    <div className="d-flex gap-2">
                      <button type="submit" className="btn-dark" disabled={submitting}>
                        {submitting ? <span className="spinner-border spinner-border-sm me-2"></span> : null}Submit
                      </button>
                      <button type="button" className="btn-out" onClick={function () { setShowForm(false); }}>Cancel</button>
                    </div>
                  </form>
                )}

                {!product.reviews || product.reviews.length === 0 ? (
                  <div className="empty-state"><i className="bi bi-chat-dots"></i><p>No reviews yet. Be first!</p></div>
                ) : (
                  product.reviews.map(function (r, i) {
                    return (
                      <div key={i} className="review-item">
                        <div className="d-flex gap-3">
                          <img className="rev-av"
                            src={r.avatar ? imgSrc(r.avatar) : 'https://ui-avatars.com/api/?name=' + encodeURIComponent(r.name || 'U') + '&background=e0e0de&size=40'}
                            alt={r.name} />
                          <div style={{ flex: 1 }}>
                            <div className="rev-name">{r.name}</div>
                            <Stars rating={r.rating} />
                            {r.createdAt && <div style={{ fontSize: 11.5, color: 'var(--gray-500)', marginTop: 2 }}>{new Date(r.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div>}
                            <div className="rev-body">{r.comment}</div>
                            <div className="rev-actions mt-2">
                              <button><i className="bi bi-hand-thumbs-up me-1"></i>Like</button>
                              <button><i className="bi bi-reply me-1"></i>Reply</button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <Newsletter />
    </div>
  );
}

export default ProductPage;
