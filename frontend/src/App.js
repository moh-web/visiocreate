// App.js - Router setup

import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar        from './components/Navbar';
import Footer        from './components/Footer';
import PrivateRoute  from './components/PrivateRoute';

import HomePage          from './pages/HomePage';
import ShopPage          from './pages/ShopPage';
import ProductPage       from './pages/ProductPage';
import CartPage          from './pages/CartPage';
import CheckoutPage      from './pages/CheckoutPage';
import OrderCompletePage from './pages/OrderCompletePage';
import BlogPage          from './pages/BlogPage';
import ContactPage       from './pages/ContactPage';
import SignInPage        from './pages/SignInPage';
import MyAccountPage     from './pages/MyAccountPage';

// Scroll to top on every route change
function ScrollTop() {
  // useLocation hook gives us the current pathname, and we run an effect whenever it changes to scroll to top
  const { pathname } = useLocation();
  // Whenever the pathname changes, we scroll to the top of the page. This ensures that when users navigate to a new page, they start at the top instead of staying at the same scroll position.
  useEffect(function () { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

// Wraps page content with Navbar + Footer
function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: '60vh' }}>{children}</main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollTop />
      <Routes>

        {/* Full-screen: no Navbar/Footer */}
        <Route path="/signin" element={<SignInPage />} />

        {/* Public routes */}
        <Route path="/"        element={<Layout><HomePage /></Layout>} />
        <Route path="/shop"    element={<Layout><ShopPage /></Layout>} />
        <Route path="/product/:id" element={<Layout><ProductPage /></Layout>} />
        <Route path="/cart"    element={<Layout><CartPage /></Layout>} />
        <Route path="/blog"    element={<Layout><BlogPage /></Layout>} />
        <Route path="/contact" element={<Layout><ContactPage /></Layout>} />

        {/* Protected routes - require login */}
        <Route path="/checkout" element={
          <PrivateRoute><Layout><CheckoutPage /></Layout></PrivateRoute>
        } />
        <Route path="/order-complete" element={
          <PrivateRoute><Layout><OrderCompletePage /></Layout></PrivateRoute>
        } />
        <Route path="/account" element={
          <PrivateRoute><Layout><MyAccountPage /></Layout></PrivateRoute>
        } />
        <Route path="/account/:section" element={
          <PrivateRoute><Layout><MyAccountPage /></Layout></PrivateRoute>
        } />

        {/* 404 */}
        <Route path="*" element={
          <Layout>
            <div className="container py-5 text-center">
              <div style={{ fontFamily: 'var(--serif)', fontSize: '6rem', color: 'var(--gray-300)', lineHeight: 1 }}>404</div>
              <h2 style={{ fontFamily: 'var(--serif)', marginTop: 8 }}>Page not found</h2>
              <p style={{ color: 'var(--gray-500)', marginBottom: 24 }}>The page you're looking for doesn't exist.</p>
              <a href="/" className="btn-dark" style={{ display: 'inline-block' }}>Go Home</a>
            </div>
          </Layout>
        } />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
