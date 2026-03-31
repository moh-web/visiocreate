// pages/SignInPage.js - Split layout: image left, form right

import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

// Unsplash living room photo that matches the design screenshot
const PHOTO = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=85';

function SignInPage() {
  const { login, register, loading } = useAuth();
  const { showToast }  = useToast();
  const navigate       = useNavigate();
  const location       = useLocation();
  const from           = location.state?.from?.pathname || '/';

  const [isLogin, setIsLogin]   = useState(true);
  const [showPw, setShowPw]     = useState(false);
  const [firstName, setFN]      = useState('');
  const [lastName,  setLN]      = useState('');
  const [email,     setEmail]   = useState('');
  const [password,  setPassword]= useState('');
  const [remember,  setRemember]= useState(false);
  const [errors, setErrors]     = useState({});

  function validate() {
    const e = {};
    if (!email || !email.includes('@'))   e.email    = 'Valid email required';
    if (!password || password.length < 6) e.password = 'Min 6 characters';
    if (!isLogin) {
      if (!firstName.trim()) e.firstName = 'Required';
      if (!lastName.trim())  e.lastName  = 'Required';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    const result = isLogin
      ? await login(email.trim(), password)
      : await register(firstName.trim(), lastName.trim(), email.trim(), password);
    if (result.success) {
      showToast(isLogin ? 'Welcome back!' : 'Account created!');
      navigate(from, { replace: true });
    } else {
      showToast(result.message, 'error');
    }
  }

  function switchMode() {
    setIsLogin(!isLogin);
    setErrors({});
    setFN(''); setLN(''); setEmail(''); setPassword('');
  }

  return (
    <div className="auth-page">
      {/* Left: photo panel - exactly matches design screenshot */}
      <div className="auth-visual">
        <img src={PHOTO} alt="Living room"
          onError={function (e) {
            e.target.style.display = 'none';
            e.target.parentElement.style.background = 'linear-gradient(160deg,#b8a898,#8a7060)';
          }} />
        <span className="auth-brand">VisioCreate</span>
      </div>

      {/* Right: form */}
      <div className="auth-side">
        <div className="auth-wrap">
          <h2>{isLogin ? 'Sign In' : 'Sign Up'}</h2>
          <p className="auth-sub">
            {isLogin ? "Don't have an account yet? " : "Already have an account? "}
            <button onClick={switchMode}>
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>

          <form onSubmit={handleSubmit} noValidate>

            {/* Name fields (register only) */}
            {!isLogin && (
              <div className="row g-3 mb-1">
                <div className="col-6">
                  <div className="auth-fld">
                    <label>First Name</label>
                    <div className="auth-inp-wrap">
                      <input className="auth-inp" placeholder="First name"
                        value={firstName} onChange={function (e) { setFN(e.target.value); }} />
                    </div>
                    {errors.firstName && <div style={{ fontSize: 11, color: '#e05050', marginTop: 3 }}>{errors.firstName}</div>}
                  </div>
                </div>
                <div className="col-6">
                  <div className="auth-fld">
                    <label>Last Name</label>
                    <div className="auth-inp-wrap">
                      <input className="auth-inp" placeholder="Last name"
                        value={lastName} onChange={function (e) { setLN(e.target.value); }} />
                    </div>
                    {errors.lastName && <div style={{ fontSize: 11, color: '#e05050', marginTop: 3 }}>{errors.lastName}</div>}
                  </div>
                </div>
              </div>
            )}

            <div className="auth-fld">
              <label>Your username or email address</label>
              <div className="auth-inp-wrap">
                <input className="auth-inp" type="email" placeholder="Your username or email address"
                  value={email} onChange={function (e) { setEmail(e.target.value); }} autoComplete="email" />
              </div>
              {errors.email && <div style={{ fontSize: 11, color: '#e05050', marginTop: 3 }}>{errors.email}</div>}
            </div>

            <div className="auth-fld">
              <label>Password</label>
              <div className="auth-inp-wrap">
                <input className="auth-inp" type={showPw ? 'text' : 'password'}
                  placeholder="Password"
                  value={password} onChange={function (e) { setPassword(e.target.value); }}
                  autoComplete={isLogin ? 'current-password' : 'new-password'} />
                <button type="button" className="eye-btn" onClick={function () { setShowPw(!showPw); }}>
                  <i className={'bi ' + (showPw ? 'bi-eye-slash' : 'bi-eye')}></i>
                </button>
              </div>
              {errors.password && <div style={{ fontSize: 11, color: '#e05050', marginTop: 3 }}>{errors.password}</div>}
            </div>

            {isLogin && (
              <div className="auth-opts">
                <label>
                  <input type="checkbox" checked={remember}
                    onChange={function (e) { setRemember(e.target.checked); }}
                    style={{ accentColor: 'var(--dark)' }} />
                  Remember me
                </label>
                <button type="button" className="forgot">Forgot password?</button>
              </div>
            )}

            <button type="submit" className="btn-signin" disabled={loading}>
              {loading
                ? <><span className="spinner-border spinner-border-sm me-2"></span>Please wait…</>
                : isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SignInPage;
