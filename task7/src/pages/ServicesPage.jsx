import React from 'react';
import './ServicesPage.css';

import service1Img from '../Rectangle 16.svg';
import service2Img from '../Rectangle 17.svg';
import service3Img from '../Rectangle 18.svg';

export default function ServicesPage({ onNavigate, onOpenModal }) {
  const services = [
    {
      id: 'shipping',
      title: '01 / SHIPPING',
      image: service1Img,
    },
    {
      id: 'warranty',
      title: '02 / WARRANTY PURCHASE',
      image: service2Img,
    },
    {
      id: 'financing',
      title: '03 / FINANCING',
      image: service3Img,
    },
  ];

  return (
    <div className="services-page section-padding">
      <div className="app-container">
        <div className="services-page-header">
          <h1 className="services-page-title syne-heading">Services</h1>
          <button 
            className="btn-pill btn-pill-dark submit-app-btn"
            onClick={onOpenModal}
          >
            Submit your application
          </button>
        </div>

        <div className="services-page-grid">
          {services.map((item) => (
            <div 
              key={item.id} 
              className="services-page-card"
              onClick={() => onNavigate && onNavigate('service-detail', item.id)}
            >
              <img src={item.image} alt={item.title} className="services-page-card-img" />
              <div className="services-page-card-overlay">
                <span className="services-page-card-label syne-heading">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
