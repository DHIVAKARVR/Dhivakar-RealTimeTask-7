import React, { useState } from 'react';
import './AuthPages.css';

export default function ResetPasswordPage({ onNavigate }) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const getPasswordStrength = (pass) => {
    if (!pass) return { label: '', class: '' };
    if (pass.length < 6) return { label: 'Weak', class: 'weak' };
    if (pass.length < 10 || !/\d/.test(pass)) return { label: 'Medium', class: 'medium' };
    return { label: 'Strong', class: 'strong' };
  };

  const strength = getPasswordStrength(newPassword);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newPassword || !confirmPassword) {
      setError('Please fill in all required fields.');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setError('');
    setIsSuccess(true);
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
          <span className="auth-badge">Security Update</span>
          <h1 className="auth-title syne-heading">Set New Password</h1>
          <p className="auth-subtitle">
            Create a new, strong password to secure your account and manage your listings.
          </p>
        </div>

        {isSuccess ? (
          <div>
            <div className="auth-alert-success">
              ✓ Your password has been successfully updated! You can now sign in with your new credentials.
            </div>

            <button 
              type="button" 
              className="btn-pill-dark auth-submit-btn"
              style={{ marginTop: '24px' }}
              onClick={() => onNavigate && onNavigate('login')}
            >
              Go to Sign In <span className="arrow-icon">→</span>
            </button>
          </div>
        ) : (
          <form className="auth-form" onSubmit={handleSubmit}>
            {error && (
              <div className="auth-alert-error">
                {error}
              </div>
            )}

            <div className="auth-input-group">
              <label className="auth-label" htmlFor="reset-new-password">New Password</label>
              <div className="auth-input-wrapper">
                <input
                  id="reset-new-password"
                  type={showPassword ? 'text' : 'password'}
                  className="auth-input auth-input-with-icon"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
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
              {newPassword && (
                <div className="password-strength-container">
                  <div className="password-strength-bar">
                    <div className={`password-strength-fill ${strength.class}`}></div>
                  </div>
                  <span className="password-strength-text">Strength: {strength.label}</span>
                </div>
              )}
            </div>

            <div className="auth-input-group">
              <label className="auth-label" htmlFor="reset-confirm-password">Confirm New Password</label>
              <input
                id="reset-confirm-password"
                type={showPassword ? 'text' : 'password'}
                className="auth-input"
                placeholder="Re-enter new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-pill-dark auth-submit-btn">
              Update Password <span className="arrow-icon">→</span>
            </button>
          </form>
        )}

        <div className="auth-footer-nav">
          Return to{' '}
          <button 
            className="auth-link" 
            onClick={() => onNavigate && onNavigate('login')}
          >
            Sign In Page
          </button>
        </div>
      </div>
    </div>
  );
}
