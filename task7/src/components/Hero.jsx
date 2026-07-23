import React from 'react';
import './Hero.css';

export default function Hero({ onFindCarClick }) {
  return (
    <section className="hero-section">
      <div className="app-container hero-container">
        <h1 className="hero-title syne-heading">
          Retro cars 1960-1970
        </h1>

        <div className="hero-bottom-row">
          <div className="hero-subtitle">
            <p>Vintage retro</p>
            <p>cars USA</p>
          </div>
          <button 
            className="btn-pill btn-pill-outline-dark hero-btn"
            onClick={onFindCarClick}
          >
            Find a car <span className="arrow-icon">↗</span>
          </button>
        </div>
      </div>
    </section>
  );
}
