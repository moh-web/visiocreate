// components/Newsletter.js

import React, { useState } from 'react';

function Newsletter() {
  const [email, setEmail]     = useState('');
  const [done, setDone]       = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (email) { setDone(true); setEmail(''); }
  }

  return (
    <section className="newsletter">
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <h2>Join Our Newsletter</h2>
        <p>Sign up for deals, new products and promotions</p>
        {done ? (
          <p style={{ color: 'var(--teal)', fontWeight: 600 }}>✓ Thank you for subscribing!</p>
        ) : (
          <form className="nl-form" onSubmit={handleSubmit}>
            <i className="bi bi-envelope" style={{ color: '#aaa', marginRight: 8 }}></i>
            <input type="email" placeholder="Email address"
              value={email} onChange={function (e) { setEmail(e.target.value); }} required />
            <button type="submit">Signup</button>
          </form>
        )}
      </div>
    </section>
  );
}

export default Newsletter;
