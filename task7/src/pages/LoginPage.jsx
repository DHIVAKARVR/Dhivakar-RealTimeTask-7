import React, { useState } from 'react';
import './AuthPages.css';

export default function LoginPage({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all required fields.');
      return;
    }
    setError('');
    setIsSuccess(true);
    setTimeout(() => {
      if (onNavigate) {
        onNavigate('home');
      }
    }, 1200);
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <button 
          className="auth-back-link" 
          onClick={() => onNavigate && onNavigate('home')}
        >
          ← Back to Cars Classic
        </button>

        <div className="auth-header">
          <span className="auth-badge">Member Access</span>
          <h1 className="auth-title syne-heading">Welcome Back</h1>
          <p className="auth-subtitle">
            Sign in to manage your vehicle listings, saved favorites, and inquiries.
          </p>
        </div>

        {isSuccess && (
          <div className="auth-alert-success">
            ✓ Successfully signed in! Redirecting to home...
          </div>
        )}

        {error && (
          <div className="auth-alert-error">
            {error}
          </div>
        )}

        {!isSuccess && (
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-input-group">
              <label className="auth-label" htmlFor="login-email">Email or Username</label>
              <input
                id="login-email"
                type="text"
                className="auth-input"
                placeholder="driver@classicautotrader.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-input-group">
              <label className="auth-label" htmlFor="login-password">Password</label>
              <div className="auth-input-wrapper">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className="auth-input auth-input-with-icon"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <div className="auth-row-between">
              <label className="auth-checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="auth-link"
                onClick={() => onNavigate && onNavigate('forgot-password')}
              >
                Forgot password?
              </button>
            </div>

            <button type="submit" className="btn-pill-dark auth-submit-btn">
              Sign In <span className="arrow-icon">→</span>
            </button>
          </form>
        )}

        <div className="auth-footer-nav">
          Don't have an account?{' '}
          <button 
            className="auth-link" 
            onClick={() => onNavigate && onNavigate('signup')}
          >
            Create an Account
          </button>
        </div>
      </div>
    </div>
  );
}
