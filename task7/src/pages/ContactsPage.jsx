import React from 'react';
import './ContactsPage.css';
import mapImg from '../Rectangle 15.svg';

export default function ContactsPage({ onOpenModal }) {
  return (
    <div className="contacts-page section-padding">
      <div className="app-container">
        <div className="contacts-page-header">
          <div className="contacts-title-col">
            <h1 className="contacts-page-title syne-heading">Contacts</h1>
          </div>
          <div className="contacts-info-col">
            <a href="tel:+17015811331" className="contacts-phone-link syne-heading">
              +1 (701) 581-1331
            </a>
            <p className="contacts-address-text">161 Trumpeter Ave, Soldotna, Alaska</p>
            <div className="contacts-btn-row">
              <button 
                className="btn-pill btn-pill-dark"
                onClick={onOpenModal}
              >
                Submit your application
              </button>
            </div>
          </div>
        </div>

        <div className="contacts-map-card">
          <img src={mapImg} alt="Map of Soldotna, Alaska location" className="contacts-map-image" />
        </div>
      </div>
    </div>
  );
}
