import React from 'react';
import './Footer.css';

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer-section">
      <div className="app-container">
        <div className="footer-content">
          <div className="footer-col footer-brand-col">
            <h3 
              className="footer-brand-name syne-heading"
              onClick={() => onNavigate && onNavigate('home')}
              style={{ cursor: 'pointer' }}
            >
              Cars Classic Autotrader
            </h3>
            <a href="#privacy" className="footer-privacy-link">Privacy Policies</a>
          </div>

          <div className="footer-col footer-links-col">
            <button onClick={() => onNavigate && onNavigate('cars')}>Cars</button>
            <button onClick={() => onNavigate && onNavigate('home', 'about')}>About Us</button>
            <button onClick={() => onNavigate && onNavigate('services')}>Services</button>
          </div>

          <div className="footer-col footer-links-col">
            <button onClick={() => onNavigate && onNavigate('contacts')}>Contacts</button>
            <button onClick={() => onNavigate && onNavigate('login')}>Sign In</button>
            <button onClick={() => onNavigate && onNavigate('signup')}>Create Account</button>
          </div>

          <div className="footer-col footer-contact-col">
            <a href="tel:+17015811331" className="footer-phone syne-heading">+1 (701) 581-1331</a>
            <p className="footer-address">161 Trumpeter Ave, Soldotna, Alaska</p>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <p>© Cars Classic Autotrader 2024</p>
        </div>
      </div>
    </footer>
  );
}
