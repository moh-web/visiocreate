// pages/BlogPage.js

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../utils/api';
import { imgSrc } from '../utils/image';
import Newsletter from '../components/Newsletter';

const PLACEHOLDER_BLOGS = [
  { title: '7 ways to decor your home like a professional', createdAt: '2023-10-16', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80' },
  { title: 'Inside a beautiful kitchen organization',        createdAt: '2023-10-16', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80' },
  { title: 'Decor your bedroom for your children',          createdAt: '2023-10-16', img: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=400&q=80' },
  { title: 'Modern home: beautiful and kid-friendly',       createdAt: '2023-10-16', img: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&q=80' },
  { title: 'Small space, big style: studio apartment ideas',createdAt: '2023-10-16', img: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=400&q=80' },
  { title: 'The art of mixing textures in home decor',      createdAt: '2023-10-16', img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80' },
];

function BlogPage() {
  const navigate = useNavigate();
  const [blogs, setBlogs]       = useState([]);
  const [total, setTotal]       = useState(0);
  const [loading, setLoading]   = useState(true);
  const [tab, setTab]           = useState('all');
  const [page, setPage]         = useState(1);
  const LIMIT = 9;

  useEffect(function () {
    setBlogs([]);
    setPage(1);
    fetchBlogs(tab, 1, false);
  }, [tab]); // eslint-disable-line
// Fetch blogs based on active tab and page number. If append is true, we add to existing blogs instead of replacing them 
  async function fetchBlogs(activeTab, pg, append) {
    setLoading(true);
    try {
      //
      const params = { page: pg, limit: LIMIT };
      if (activeTab === 'featured') params.featured = 'true';
      const { data } = await API.get('/blog', { params });
      const fetched = data.blogs || [];
      
      if (append) setBlogs(function (prev) { return [...prev, ...fetched]; });
      else        setBlogs(fetched);
      setTotal(data.total || 0);
    } catch { if (!append) setBlogs([]); }
    setLoading(false);
  }

  function loadMore() {
    const next = page + 1;
    setPage(next);
    fetchBlogs(tab, next, true);
  }

  function changeTab(t) { setTab(t); }

  // Use placeholder blogs when DB is empty
  const display = !loading && blogs.length === 0 ? PLACEHOLDER_BLOGS : blogs;

  function getBlogImg(b) {
    if (b.image) return imgSrc(b.image);
    if (b.img)   return b.img;
    return '';
  }

  return (
    <div>
      <div className="container">
        {/* Hero - matches design screenshot */}
        <div className="blog-hero">
          <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400&q=80" alt="Blog hero" />
          <div className="blog-ov"></div>
          <div className="blog-hc">
            <div style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 6 }}>
              <Link to="/">Home</Link> › <span style={{ color: 'var(--dark)' }}>Blog</span>
            </div>
            <h1>Our Blog</h1>
            <p>Home ideas and design inspiration</p>
          </div>
        </div>

        {/* Filter tabs + sort row */}
        <div className="d-flex justify-content-between align-items-end mb-1 flex-wrap gap-2">
          <div className="blog-tabs">
            <button className={'blog-tab' + (tab === 'all' ? ' active' : '')} onClick={function () { changeTab('all'); }}>All Blog</button>
            <button className={'blog-tab' + (tab === 'featured' ? ' active' : '')} onClick={function () { changeTab('featured'); }}>Featured</button>
          </div>
          <div className="d-flex align-items-center gap-2 pb-1" style={{ marginBottom: 2 }}>
            <span style={{ fontSize: 13, color: 'var(--gray-500)' }}>Sort by</span>
            <select style={{ border: '1px solid var(--border)', borderRadius: 6, padding: '6px 10px', fontSize: 13, fontFamily: 'var(--sans)', outline: 'none' }}>
              <option>Newest</option>
              <option>Oldest</option>
            </select>
            <div className="view-btns">
              {['bi-grid-3x3-gap', 'bi-grid', 'bi-layout-split', 'bi-list-ul'].map(function (icon, i) {
                return <button key={i}><i className={'bi ' + icon}></i></button>;
              })}
            </div>
          </div>
        </div>

        {/* Blog grid */}
        {loading && blogs.length === 0 ? (
          <div className="row g-4">
            {Array.from({ length: 9 }).map(function (_, i) {
              return (
                <div key={i} className="col-md-4">
                  <div className="skel" style={{ aspectRatio: '4/3', borderRadius: 12 }}></div>
                  <div className="skel mt-3" style={{ height: 12, width: '85%' }}></div>
                  <div className="skel mt-2" style={{ height: 10, width: '50%' }}></div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="row g-4">
            {display.map(function (b, idx) {
              const src = getBlogImg(b);
              return (
                <div key={b._id || idx} className="col-md-4">
                  <div className="blog-card" onClick={function () { if (b._id) navigate('/blog/' + b._id); }}
                    style={{ cursor: b._id ? 'pointer' : 'default' }}>
                    <div className="blog-img">
                      {src ? (
                        <img src={src} alt={b.title}
                          onError={function (e) { e.target.parentElement.style.background = 'var(--gray-200)'; e.target.style.display = 'none'; }} />
                      ) : (
                        <div style={{ background: 'hsl(' + (30 + idx * 15) + ',15%,' + (88 - (idx % 5) * 3) + '%)', height: '100%', minHeight: 200 }}></div>
                      )}
                    </div>
                    <h5>{b.title}</h5>
                    <div className="blog-date">
                      {new Date(b.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </div>
                    {b._id && <span className="read-more">Read More →</span>}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Show more button */}
        {blogs.length < total && !loading && (
          <button className="show-more-btn" onClick={loadMore}>Show more</button>
        )}
        {display === PLACEHOLDER_BLOGS && (
          <button className="show-more-btn" style={{ opacity: 0.5, pointerEvents: 'none' }}>Show more</button>
        )}
        {loading && blogs.length > 0 && (
          <div className="d-flex justify-content-center mt-4"><div className="spinner-border spinner-border-sm"></div></div>
        )}
      </div>

      <Newsletter />
    </div>
  );
}

export default BlogPage;
