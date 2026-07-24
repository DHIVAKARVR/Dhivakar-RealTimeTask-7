import React, { useState } from 'react';
import './Navbar.css';

export default function Navbar({ activeView, onNavigate, onOpenModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleNavClick = (view, hash) => {
    if (onNavigate) {
      onNavigate(view, hash);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar-header">
      <div className="app-container navbar-container">
        <button 
          className="navbar-logo syne-heading"
          onClick={() => handleNavClick('home')}
        >
          Cars Classic Autotrader
        </button>

        <nav className="navbar-links">
          <button 
            className={`nav-link ${activeView === 'cars' ? 'active' : ''}`}
            onClick={() => handleNavClick('cars', 'cars')}
          >
            Cars
          </button>
          <button 
            className={`nav-link ${activeView === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('home', 'about')}
          >
            About Us
          </button>
          <button 
            className={`nav-link ${activeView === 'services' ? 'active' : ''}`}
            onClick={() => handleNavClick('services', 'services')}
          >
            Services
          </button>
          <button 
            className={`nav-link ${activeView === 'contacts' ? 'active' : ''}`}
            onClick={() => handleNavClick('contacts')}
          >
            Contacts
          </button>
        </nav>

        <div className="navbar-right-actions">
          <div className="navbar-phone">
            <a href="tel:+12403751288">+1 (240) 375-1288</a>
          </div>

          <button 
            className={`btn-pill ${activeView === 'login' || activeView === 'signup' ? 'active-auth' : ''}`}
            onClick={() => handleNavClick('login')}
          >
            Sign In
          </button>
        </div>

        <button 
          className="mobile-hamburger" 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
        </button>

        {mobileMenuOpen && (
          <div className="mobile-menu-drawer">
            <button onClick={() => handleNavClick('cars', 'cars')}>Cars</button>
            <button onClick={() => handleNavClick('home', 'about')}>About Us</button>
            <button onClick={() => handleNavClick('services', 'services')}>Services</button>
            <button onClick={() => handleNavClick('contacts')}>Contacts</button>
            <button className="btn-pill-dark" style={{ marginTop: '8px', justifyContent: 'center' }} onClick={() => handleNavClick('login')}>
              Sign In <span className="arrow-icon">→</span>
            </button>
            <a href="tel:+12403751288" className="mobile-phone-link">+1 (240) 375-1288</a>
          </div>
        )}
      </div>
    </header>
  );
}
