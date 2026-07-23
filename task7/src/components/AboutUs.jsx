import React from 'react';
import './AboutUs.css';
import vintageCarCutout from '../7016c2ede1e3fc3b358792263629dc44 1.svg';

export default function AboutUs() {
  return (
    <section id="about" className="about-section section-padding">
      <div className="app-container">
        <div className="about-top-row">
          <div className="about-title-col">
            <h2 className="about-title syne-heading">
              About us<br />in numbers
            </h2>
          </div>
          <div className="about-text-col">
            <p className="about-description">
              From acquisition to restoration, we specialize in iconic automobiles,&nbsp;
              ensuring each drive is a celebration of timeless style. Elevate your journey&nbsp;
              with our passion for preserving automotive heritage.
            </p>
          </div>
        </div>
      </div>

      <div className="about-circles-container">
        <div className="about-circles-grid">
          <div className="metric-circle">
            <div className="metric-content">
              <span className="metric-number syne-heading">32</span>
              <span className="metric-label">Retro car</span>
            </div>
          </div>

          <div className="metric-circle">
            <div className="metric-content">
              <span className="metric-number syne-heading">400</span>
              <span className="metric-label">Satisfied clients</span>
            </div>
          </div>

          <div className="metric-circle">
            <div className="metric-content">
              <div className="metric-number-wrapper">
                <span className="metric-number syne-heading">5</span>
                <span className="metric-sub-years">Years</span>
              </div>
              <span className="metric-label">Delighting our clients</span>
            </div>
          </div>
        </div>

        <img
          src={vintageCarCutout}
          alt="Vintage luxury classic car"
          className="about-car-below"
        />
      </div>
    </section>
  );
}
