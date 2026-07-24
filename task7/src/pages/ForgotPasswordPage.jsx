import React, { useState } from 'react';
import './AuthPages.css';

export default function ForgotPasswordPage({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <button 
          className="auth-back-link" 
          onClick={() => onNavigate && onNavigate('login')}
        >
          ← Back to Sign In
        </button>

        <div className="auth-header">
          <span className="auth-badge">Account Recovery</span>
          <h1 className="auth-title syne-heading">Reset Password</h1>
          <p className="auth-subtitle">
            Enter your registered email address and we will send you a secure link to reset your account password.
          </p>
        </div>

        {error && (
          <div className="auth-alert-error">
            {error}
          </div>
        )}

        {submitted ? (
          <div>
            <div className="auth-alert-success">
              ✓ We have sent a password reset link to <strong>{email}</strong>. Please check your inbox and spam folder.
            </div>

            <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button 
                type="button" 
                className="btn-pill-dark auth-submit-btn"
                onClick={() => onNavigate && onNavigate('reset-password')}
              >
                Proceed to Reset Password Page <span className="arrow-icon">→</span>
              </button>

              <button 
                type="button"
                className="btn-pill"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => onNavigate && onNavigate('login')}
              >
                Return to Sign In
              </button>
            </div>
          </div>
        ) : (
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-input-group">
              <label className="auth-label" htmlFor="forgot-email">Registered Email Address</label>
              <input
                id="forgot-email"
                type="email"
                className="auth-input"
                placeholder="your.email@classicautotrader.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-pill-dark auth-submit-btn">
              Send Reset Link <span className="arrow-icon">→</span>
            </button>
          </form>
        )}

        <div className="auth-footer-nav">
          Remembered your password?{' '}
          <button 
            className="auth-link" 
            onClick={() => onNavigate && onNavigate('login')}
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
