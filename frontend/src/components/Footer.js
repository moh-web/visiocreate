// components/Footer.js

import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="vc-footer">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
          <div className="d-flex align-items-center">
            <span className="brand">VisioCreate</span>
            <span className="tagline">Gift &amp; Decoration Store</span>
          </div>
          <ul className="flinks mb-0">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/shop?featured=true">Product</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
          <div className="slinks">
            <a href="#instagram"><i className="bi bi-instagram"></i></a>
            <a href="#facebook"><i className="bi bi-facebook"></i></a>
            <a href="#youtube"><i className="bi bi-youtube"></i></a>
          </div>
        </div>
        <hr />
        <div className="d-flex flex-wrap justify-content-between align-items-center">
          <span className="copy">Copyright © 2024 VisioCreate. All rights reserved</span>
          <div>
            <a href="#privacy" className="legal">Privacy Policy</a>
            <a href="#terms"   className="legal" style={{ marginLeft: 14 }}>Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
