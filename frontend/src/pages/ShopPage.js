// pages/ShopPage.js

import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import API from '../utils/api';
import ProductCard from '../components/ProductCard';
import Newsletter from '../components/Newsletter';

const CATS = ['All Rooms', 'Living Room', 'Bedroom', 'Kitchen', 'Bathroom', 'Dining', 'Outdoor'];
const PRICES = [
  { label: 'All Price',         min: null,  max: null },
  { label: '$0.00 – 99.99',    min: 0,     max: 99.99 },
  { label: '$100.00 – 199.99', min: 100,   max: 199.99 },
  { label: '$200.00 – 299.99', min: 200,   max: 299.99 },
  { label: '$300.00 – 399.99', min: 300,   max: 399.99 },
  { label: '$400.00+',         min: 400,   max: null },
];
const LIMIT = 9;

function ShopPage() {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [total, setTotal]       = useState(0);
  const [loading, setLoading]   = useState(true);
  const [view, setView]         = useState('grid3');

  const cat      = params.get('category') || 'All Rooms';
  const priceIdx = parseInt(params.get('priceIdx') || '0');
  const sort     = params.get('sort') || '';
  const search   = params.get('search') || '';
  const page     = parseInt(params.get('page') || '1');

  useEffect(function () {
    async function load() {
      setLoading(true);
      try {
        const p = { page, limit: LIMIT };
        if (sort) p.sort = sort;
        if (cat !== 'All Rooms') p.category = cat;
        const range = PRICES[priceIdx];
        if (range.min !== null) p.minPrice = range.min;
        if (range.max !== null) p.maxPrice = range.max;
        if (search) p.search = search;
        const { data } = await API.get('/products', { params: p });
        setProducts(data.products || []);
        setTotal(data.total || 0);
      } catch { setProducts([]); }
      setLoading(false);
    }
    load();
  }, [cat, priceIdx, sort, search, page]);

  function setParam(key, value) {
    const next = new URLSearchParams(params);
    next.set(key, String(value));
    if (key !== 'page') next.set('page', '1');
    setParams(next);
  }

  const colClass = { grid4: 'col-6 col-md-3', grid3: 'col-6 col-md-4', list: 'col-12' }[view] || 'col-6 col-md-4';
  const totalPages = Math.ceil(total / LIMIT);

  return (
    <div>
      <div className="container">
        {/* Hero */}
        <div className="shop-hero">
          <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400&q=80" alt="" />
          <div className="sov"></div>
          <div className="shc">
            <div className="shop-bc"><Link to="/" style={{ color: 'rgba(255,255,255,.8)' }}>Home</Link> › Shop</div>
            <h1>Shop Page</h1>
            <p>Let's design the place you always imagined.</p>
          </div>
        </div>

        {search && (
          <div className="d-flex align-items-center gap-2 mb-3 p-3" style={{ background: 'var(--gray-100)', borderRadius: 8 }}>
            <i className="bi bi-search"></i>
            <span>Results for "<strong>{search}</strong>"</span>
            <button onClick={function () { const n = new URLSearchParams(params); n.delete('search'); setParams(n); }}
              style={{ marginLeft: 'auto', background: 'none', border: 'none', fontSize: 18, color: 'var(--gray-500)' }}>×</button>
          </div>
        )}

        <div className="row g-4">
          {/* Sidebar */}
          <div className="col-md-3 d-none d-md-block">
            <div className="filter-sidebar">
              <h6>Categories</h6>
              {CATS.map(function (c) {
                return (
                  <button key={c} className={'cat-btn' + (cat === c ? ' active' : '')}
                    onClick={function () { setParam('category', c); }}>{c}</button>
                );
              })}
              <hr style={{ margin: '18px 0' }} />
              <h6>Price</h6>
              {PRICES.map(function (p, i) {
                return (
                  <div key={i} className="price-item" onClick={function () { setParam('priceIdx', i); }}>
                    <input type="checkbox" readOnly checked={priceIdx === i} onChange={function () {}} />
                    {p.label}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Products */}
          <div className="col-md-9">
            <div className="sort-bar">
              <span className="title">
                {cat === 'All Rooms' ? 'All Products' : cat}
                <span style={{ color: 'var(--gray-500)', fontSize: 13, marginLeft: 6 }}>({total})</span>
              </span>
              <div className="d-flex align-items-center gap-2">
                <select className="sort-sel" value={sort} onChange={function (e) { setParam('sort', e.target.value); }}>
                  <option value="">Sort by</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
                <div className="view-btns">
                  {[['grid3','bi-grid-3x3-gap'],['grid4','bi-grid'],['list','bi-list-ul']].map(function ([m, icon]) {
                    return <button key={m} className={view === m ? 'active' : ''} onClick={function () { setView(m); }}><i className={'bi ' + icon}></i></button>;
                  })}
                </div>
              </div>
            </div>

            {/* Mobile filters */}
            <div className="d-md-none d-flex gap-2 mb-3">
              <select value={cat} onChange={function (e) { setParam('category', e.target.value); }}
                style={{ flex: 1, border: '1px solid var(--border)', borderRadius: 7, padding: '8px 12px', fontSize: 13, fontFamily: 'var(--sans)', outline: 'none' }}>
                {CATS.map(function (c) { return <option key={c}>{c}</option>; })}
              </select>
              <select value={priceIdx} onChange={function (e) { setParam('priceIdx', e.target.value); }}
                style={{ flex: 1, border: '1px solid var(--border)', borderRadius: 7, padding: '8px 12px', fontSize: 13, fontFamily: 'var(--sans)', outline: 'none' }}>
                {PRICES.map(function (p, i) { return <option key={i} value={i}>{p.label}</option>; })}
              </select>
            </div>

            {loading ? (
              <div className="row g-3">
                {Array.from({ length: 9 }).map(function (_, i) {
                  return (
                    <div key={i} className={colClass}>
                      <div style={{ borderRadius: 12, overflow: 'hidden' }}>
                        <div className="skel" style={{ aspectRatio: '1' }}></div>
                        <div style={{ padding: '10px 13px' }}>
                          <div className="skel" style={{ height: 10, width: '70%', marginBottom: 6 }}></div>
                          <div className="skel" style={{ height: 10, width: '40%' }}></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : products.length === 0 ? (
              <div className="empty-state">
                <i className="bi bi-search"></i>
                <h5>No products found</h5>
                <p>Try adjusting your filters.</p>
                <button className="btn-dark mt-3" onClick={function () { setParams({}); }}>Clear Filters</button>
              </div>
            ) : (
              <div className="row g-3">
                {products.map(function (p) {
                  return <div key={p._id} className={colClass}><ProductCard product={p} /></div>;
                })}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="d-flex justify-content-center gap-2 mt-4 flex-wrap">
                <button className="btn-out px-3 py-1" disabled={page <= 1} onClick={function () { setParam('page', page - 1); }}>
                  <i className="bi bi-chevron-left"></i>
                </button>
                {Array.from({ length: totalPages }, function (_, i) { return i + 1; }).map(function (n) {
                  return (
                    <button key={n} onClick={function () { setParam('page', n); }}
                      style={{ width: 36, height: 36, borderRadius: 7, border: '1.5px solid var(--border)', background: n === page ? 'var(--dark)' : '#fff', color: n === page ? '#fff' : 'var(--dark)', fontWeight: n === page ? 600 : 400 }}>
                      {n}
                    </button>
                  );
                })}
                <button className="btn-out px-3 py-1" disabled={page >= totalPages} onClick={function () { setParam('page', page + 1); }}>
                  <i className="bi bi-chevron-right"></i>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <Newsletter />
    </div>
  );
}

export default ShopPage;
