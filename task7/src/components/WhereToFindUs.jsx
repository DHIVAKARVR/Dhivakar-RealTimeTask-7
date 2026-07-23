import React from 'react';
import './WhereToFindUs.css';
import mapImg from '../Rectangle 15.svg';

export default function WhereToFindUs({ onOpenModal }) {
  return (
    <section id="contacts" className="wheretofindus-section section-padding">
      <div className="app-container">
        <div className="wheretofindus-top-row">
          <div className="wheretofindus-title-col">
            <h2 className="wheretofindus-title syne-heading">
              Where<br />to find us
            </h2>
          </div>
          <div className="wheretofindus-info-col">
            <a href="tel:+17015811331" className="location-phone">+1 (701) 581-1331</a>
            <p className="location-address">161 Trumpeter Ave, Soldotna, Alaska</p>
            <div className="location-btn-wrapper">
              <button 
                className="btn-pill btn-pill-outline-dark"
                onClick={onOpenModal}
              >
                Submit your application
              </button>
            </div>
          </div>
        </div>

        <div className="wheretofindus-map-wrapper">
          <img src={mapImg} alt="Map of Soldotna, Alaska location" className="wheretofindus-map-img" />
        </div>
      </div>
    </section>
  );
}
