// pages/HomePage.js

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../utils/api';
import { imgSrc } from '../utils/image';
import ProductCard from '../components/ProductCard';
import Newsletter from '../components/Newsletter';

const SLIDES = [
  // These are just placeholders. In a real app, you'd fetch these from the backend or a CMS.
  { title: 'Transform Your Space, Elevate Your Life', desc: 'VisioCreate is a gift & decorations store based in HCMC, Vietnam. Est since 2019.', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80' },
  { title: 'Discover Modern Living Designs',          desc: 'Handpicked furniture and decor for every room in your home.',                       img: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1200&q=80' },
  { title: 'New Arrivals Every Week',                 desc: 'Fresh styles and seasonal collections updated regularly.',                          img: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=1200&q=80' },
];

const CATS = [
  { label: 'Living Room', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80', large: true, q: 'Living+Room' },
  { label: 'Bedroom',     img: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=400&q=80', large: false, q: 'Bedroom' },
  { label: 'Kitchen',     img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80', large: false, q: 'Kitchen' },
 
];

function HomePage() {
  const navigate = useNavigate();
  const [slide, setSlide]           = useState(0);
  const [products, setProducts]     = useState([]);
  const [blogs, setBlogs]           = useState([]);
  const [loading, setLoading]       = useState(true);

  // Auto-advance slider
  //
  useEffect(function () {
    
    const t = setInterval(function () {
      setSlide(function (p) { return (p + 1) % SLIDES.length; });
    }, 5000);
    return function () { clearInterval(t); };
  }, []);
// Load new arrivals and latest blogs on mount
  useEffect(function () {
    async function load() {
      try {
        
        const [pr, br] = await Promise.allSettled([
          API.get('/products/new-arrivals'),
          API.get('/blog', { params: { limit: 3 } }),
        ]);
        if (pr.status === 'fulfilled') setProducts(pr.value.data || []);
        if (br.status === 'fulfilled') setBlogs(br.value.data?.blogs || []);
      } catch {}
      setLoading(false);
    }
    load();
  }, []);

  const PLACEHOLDER_BLOGS = [
    { title: '7 ways to decor your home',   date: 'October 16, 2023', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80' },
    { title: 'Kitchen organization',        date: 'October 16, 2023', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80' },
    { title: 'Decor your bedroom',          date: 'October 16, 2023', img: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=400&q=80' },
  ];
  const displayBlogs = blogs.length > 0 ? blogs : PLACEHOLDER_BLOGS;

  return (
    <div>
      <div className="container">

        {/* ===== HERO SLIDER ===== */}
        <div className="hero-slider">
          <img className="hero-bg" src={SLIDES[slide].img} alt="" />
          <div className="hero-ov"></div>
          <div className="hero-content">
            <h1>{SLIDES[slide].title}</h1>
            <p>{SLIDES[slide].desc}</p>
            <button className="btn-hero" onClick={function () { navigate('/shop'); }}>Shop Now →</button>
          </div>
          <button className="hero-arrow prev" onClick={function () { setSlide(function (p) { return (p - 1 + SLIDES.length) % SLIDES.length; }); }}>
            <i className="bi bi-chevron-left"></i>
          </button>
          <button className="hero-arrow next" onClick={function () { setSlide(function (p) { return (p + 1) % SLIDES.length; }); }}>
            <i className="bi bi-chevron-right"></i>
          </button>
          <div className="hero-dots">
            {SLIDES.map(function (_, i) {
              return <button key={i} className={'hero-dot' + (i === slide ? ' active' : '')} onClick={function () { setSlide(i); }}></button>;
            })}
          </div>
        </div>

        {/* ===== CATEGORY GRID ===== */}
        <div className="cat-grid">
          {CATS.map(function (cat) {
            return (
              // Each category card navigates to the shop page with a category filter when clicked
              
              <div key={cat.label} className={'cat-card' + (cat.large ? ' large' : '')}
              
                onClick={function () { navigate('/shop?category=' + cat.q); }}>
                <img src={cat.img} alt={cat.label} />
                <h3>{cat.label}</h3>
                
                <Link to={'/shop?category=' + cat.q}
                //
                  onClick={function (e) { e.stopPropagation(); }}>
                  Shop Now →
                </Link>
              </div>
            );
          })}
        </div>

        {/* ===== NEW ARRIVALS ===== */}
        <div className="sec-hdr">
          <h2>New<br />Arrivals</h2>
          <Link to="/shop">More Products →</Link>
        </div>

        {loading ? (
          <div className="row g-3">
            //
            {[1,2,3,4,5].map(function (i) {
              return (
                <div key={i} className="col-6 col-md-4 col-lg">
                  <div style={{ borderRadius: 12, overflow: 'hidden' }}>
                    <div className="skel" style={{ aspectRatio: '1', marginBottom: 8 }}></div>
                    <div className="skel" style={{ height: 12, width: '70%', marginBottom: 6 }}></div>
                    <div className="skel" style={{ height: 12, width: '40%' }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <i className="bi bi-bag"></i>
            <p>No products yet. <Link to="/shop">Browse shop</Link></p>
          </div>
        ) : (
          <div className="row g-3">
            {products.map(function (p) {
              return (
                <div key={p._id} className="col-6 col-md-4 col-lg">
                  <ProductCard product={p} />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ===== FEATURES STRIP ===== */}
      <div className="container">
        <div className="feat-strip">
          <div className="row g-3">
            {[
              { icon: 'bi-truck',                 t: 'Free Shipping',   s: 'Order above $200' },
              { icon: 'bi-arrow-counterclockwise', t: 'Money-back',      s: '30 days guarantee' },
              { icon: 'bi-shield-lock',            t: 'Secure Payments', s: 'Secured by Stripe' },
              { icon: 'bi-telephone',              t: '24/7 Support',    s: 'Phone and Email support' },
            ].map(function (f) {
              return (
                <div key={f.t} className="col-6 col-md-3">
                  <div className="feat-item">
                    <i className={'bi ' + f.icon}></i>
                    <div>
                      <div className="feat-t">{f.t}</div>
                      <div className="feat-s">{f.s}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ===== PROMO BANNER ===== */}
      <div className="container">
        <div className="promo-banner">
          <div className="promo-img">
            <img src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80" alt="Promo" />
          </div>
          <div className="promo-body">
            <div className="promo-tag">SALE UP TO 35% OFF</div>
            <h2>HUNDREDS of<br />New lower prices!</h2>
            <p>It's more affordable than ever to give every room in your home a stylish makeover</p>
            <button className="btn-dark" onClick={function () { navigate('/shop'); }}>Shop Now →</button>
          </div>
        </div>
      </div>

      {/* ===== ARTICLES ===== */}
      <div className="container my-5">
        <div className="sec-hdr">
          <h2>Articles</h2>
          <Link to="/blog">More Articles →</Link>
        </div>
        <div className="row g-4">
          {displayBlogs.map(function (b, idx) {
            const src = b.image ? imgSrc(b.image) : (b.img || '');
            return (
              <div key={b._id || idx} className="col-md-4">
                <div className="blog-card" onClick={function () { if (b._id) navigate('/blog/' + b._id); }}>
                  <div className="blog-img">
                    {src
                      ? <img src={src} alt={b.title} onError={function (e) { e.target.style.display = 'none'; }} />
                      : <div style={{ background: 'var(--gray-200)', height: '100%', minHeight: 200 }}></div>
                    }
                  </div>
                  <h5>{b.title}</h5>
                  <div className="blog-date">
                    {b.date || (b.createdAt && new Date(b.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }))}
                  </div>
                  <span className="read-more">Read More →</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Newsletter />
    </div>
  );
}

export default HomePage;
