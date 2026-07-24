import React, { useState } from 'react';
import './AuthPages.css';

export default function SignupPage({ onNavigate }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: '', class: '' };
    if (pass.length < 6) return { score: 1, label: 'Weak', class: 'weak' };
    if (pass.length < 10 || !/\d/.test(pass)) return { score: 2, label: 'Medium', class: 'medium' };
    return { score: 3, label: 'Strong', class: 'strong' };
  };

  const strength = getPasswordStrength(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName || !email || !password || !confirmPassword) {
      setError('Please fill in all required fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!agreeTerms) {
      setError('You must agree to the Terms of Service and Privacy Policy.');
      return;
    }

    setError('');
    setIsSuccess(true);
    setTimeout(() => {
      if (onNavigate) {
        onNavigate('login');
      }
    }, 1500);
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
          <span className="auth-badge">Join Autotrader</span>
          <h1 className="auth-title syne-heading">Create Account</h1>
          <p className="auth-subtitle">
            Register to list your classic vehicles, saved searches, and connect directly with sellers.
          </p>
        </div>

        {isSuccess && (
          <div className="auth-alert-success">
            ✓ Account created successfully! Redirecting to Sign In...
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
              <label className="auth-label" htmlFor="signup-name">Full Name</label>
              <input
                id="signup-name"
                type="text"
                className="auth-input"
                placeholder="Eleanor Vance"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className="auth-input-group">
              <label className="auth-label" htmlFor="signup-email">Email Address</label>
              <input
                id="signup-email"
                type="email"
                className="auth-input"
                placeholder="eleanor@classicautotrader.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-input-group">
              <label className="auth-label" htmlFor="signup-phone">Phone Number (Optional)</label>
              <input
                id="signup-phone"
                type="tel"
                className="auth-input"
                placeholder="+1 (240) 000-0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="auth-input-group">
              <label className="auth-label" htmlFor="signup-password">Password</label>
              <div className="auth-input-wrapper">
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  className="auth-input auth-input-with-icon"
                  placeholder="Create a strong password"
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
              {password && (
                <div className="password-strength-container">
                  <div className="password-strength-bar">
                    <div className={`password-strength-fill ${strength.class}`}></div>
                  </div>
                  <span className="password-strength-text">Password strength: {strength.label}</span>
                </div>
              )}
            </div>

            <div className="auth-input-group">
              <label className="auth-label" htmlFor="signup-confirm-password">Confirm Password</label>
              <input
                id="signup-confirm-password"
                type={showPassword ? 'text' : 'password'}
                className="auth-input"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <label className="auth-checkbox-label" style={{ marginTop: '6px' }}>
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
              />
              <span>
                I agree to the <a href="#terms" className="auth-link" onClick={(e) => e.preventDefault()}>Terms of Service</a> and <a href="#privacy" className="auth-link" onClick={(e) => e.preventDefault()}>Privacy Policy</a>.
              </span>
            </label>

            <button type="submit" className="btn-pill-dark auth-submit-btn">
              Create Account <span className="arrow-icon">→</span>
            </button>
          </form>
        )}

        <div className="auth-footer-nav">
          Already have an account?{' '}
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
