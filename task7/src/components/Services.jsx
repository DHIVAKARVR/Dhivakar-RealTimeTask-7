import React from 'react';
import './Services.css';

import service1Img from '../Rectangle 16.svg';
import service2Img from '../Rectangle 17.svg';
import service3Img from '../Rectangle 18.svg';

export default function Services({ onNavigate, onOpenModal }) {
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
    <section id="services" className="services-section section-padding">
      <div className="app-container">
        <div className="services-header">
          <h2 className="services-title syne-heading">Services</h2>
          <button 
            className="btn-pill btn-pill-dark"
            onClick={onOpenModal}
          >
            Submit your application
          </button>
        </div>

        <div className="services-grid">
          {services.map((item) => (
            <div 
              key={item.id} 
              className="service-card"
              onClick={() => onNavigate && onNavigate('service-detail', item.id)}
            >
              <img src={item.image} alt={item.title} className="service-card-img" />
              <div className="service-card-overlay">
                <span className="service-label syne-heading">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
