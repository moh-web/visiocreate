// pages/ContactPage.js

import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';

function ContactPage() {
  const { showToast } = useToast();
  const [name, setName]       = useState('');
  const [email, setEmail]     = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    await new Promise(function (r) { setTimeout(r, 800); });
    showToast("Message sent! We'll get back to you soon.");
    setName(''); setEmail(''); setMessage('');
    setSending(false);
  }

  return (
    <div>
      <div className="container py-5">
        {/* Breadcrumb */}
        <div style={{ fontSize: 12.5, color: 'var(--gray-500)', marginBottom: 24 }}>
          Home › <span style={{ color: 'var(--dark)' }}>Contact Us</span>
        </div>

        {/* Hero text - matches design */}
        <div style={{ maxWidth: 560, marginBottom: 48 }}>
          <h1 style={{ fontFamily: 'var(--serif)', fontSize: '2.6rem', lineHeight: 1.2, marginBottom: 18 }}>
            We believe in sustainable decor. We're passionate about life at home.
          </h1>
          <p style={{ fontSize: 13.5, color: '#555', lineHeight: 1.8 }}>
            Our features timeless furniture, with natural fabrics, curved lines, plenty of mirrors and classic design, which can be incorporated into any decor project. The pieces enchant for their sobriety, to last for generations, faithful to the shapes of each period, with a touch of the present.
          </p>
        </div>

        {/* About us section */}
        <div className="row g-0 mb-5" style={{ background: 'var(--gray-100)', borderRadius: 14, overflow: 'hidden' }}>
          <div className="col-md-5" style={{ minHeight: 280, position: 'relative', overflow: 'hidden' }}>
            <img src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80"
              alt="Living room"
              style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
          </div>
          <div className="col-md-7 p-5 d-flex flex-column justify-content-center">
            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', marginBottom: 16 }}>About Us</h3>
            <p style={{ fontSize: 13.5, color: '#555', lineHeight: 1.8, marginBottom: 8 }}>
              VisioCreate is a gift &amp; decorations store based in HCMC, Vietnam. Est since 2019.
            </p>
            <p style={{ fontSize: 13.5, color: '#555', lineHeight: 1.8, marginBottom: 22 }}>
              Our customer service is always prepared to support you 24/7.
            </p>
            <a href="/shop" style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--dark)' }}>Shop Now →</a>
          </div>
        </div>

        {/* Contact Us heading */}
        <h2 className="text-center mb-4" style={{ fontFamily: 'var(--serif)', fontSize: '2rem' }}>Contact Us</h2>

        {/* Contact cards */}
        <div className="row g-3 mb-5">
          <div className="col-md-4">
            <div className="cont-card">
              <i className="bi bi-geo-alt"></i>
              <div className="cont-type">Address</div>
              <div className="cont-val">234 Hai Trieu, Ho Chi Minh City,<br />Viet Nam</div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="cont-card">
              <i className="bi bi-telephone"></i>
              <div className="cont-type">Contact Us</div>
              <div className="cont-val">+84 234 567 890</div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="cont-card">
              <i className="bi bi-envelope"></i>
              <div className="cont-type">Email</div>
              <div className="cont-val">hello@VisioCreate.com</div>
            </div>
          </div>
        </div>

        {/* Form + Map */}
        <div className="row g-4 mb-5">
          <div className="col-md-6">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="field-lbl">Full Name</label>
                <input className="vc-input" placeholder="Your Name"
                  value={name} onChange={function (e) { setName(e.target.value); }} required />
              </div>
              <div className="mb-3">
                <label className="field-lbl">Email Address</label>
                <input className="vc-input" type="email" placeholder="Your Email"
                  value={email} onChange={function (e) { setEmail(e.target.value); }} required />
              </div>
              <div className="mb-4">
                <label className="field-lbl">Message</label>
                <textarea className="vc-input" rows={5} placeholder="Your message"
                  value={message} onChange={function (e) { setMessage(e.target.value); }} required
                  style={{ resize: 'vertical' }}></textarea>
              </div>
              <button type="submit" className="btn-dark" disabled={sending}>
                {sending ? <><span className="spinner-border spinner-border-sm me-2"></span>Sending…</> : 'Send Message'}
              </button>
            </form>
          </div>
          <div className="col-md-6">
            <div style={{ borderRadius: 12, overflow: 'hidden', height: '100%', minHeight: 300 }}>
              <iframe
                title="VisioCreate Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.5!2d106.698!3d10.776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ2JzMzLjYiTiAxMDbCsDQxJzUyLjgiRQ!5e0!3m2!1sen!2s!4v1!5m2!1sen!2s"
                width="100%" height="100%"
                style={{ border: 0, display: 'block', minHeight: 300 }}
                allowFullScreen loading="lazy">
              </iframe>
            </div>
          </div>
        </div>

        {/* Features strip */}
        <div style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '28px 0', marginBottom: 40 }}>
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
                    <div><div className="feat-t">{f.t}</div><div className="feat-s">{f.s}</div></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
