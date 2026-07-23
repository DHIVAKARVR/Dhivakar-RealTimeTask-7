import React from 'react';
import './CarGrid.css';

import car1Img from '../Rectangle 12.svg';
import car2Img from '../Rectangle 13.svg';
import car3Img from '../Rectangle 12 (1).svg';
import car4Img from '../Rectangle 13 (1).svg';
import car5Img from '../Rectangle 12 (2).svg';
import carWatermarkImg from '../7016c2ede1e3fc3b358792263629dc44 1.svg';

export default function CarGrid({ onSelectCar, onNavigate, onOpenModal }) {
  const cars = [
    {
      id: 1,
      price: '$39 000',
      title: '1967 Toyota 2000GT',
      miles: '14,900 miles',
      image: car1Img,
    },
    {
      id: 2,
      price: '$66 700',
      title: '1967 Toyota 2000GT',
      miles: '14,900 miles',
      image: car2Img,
    },
    {
      id: 3,
      price: '$39 000',
      title: '1967 Toyota 2000GT',
      miles: '14,900 miles',
      image: car3Img,
    },
    {
      id: 4,
      price: '$66 700',
      title: '1967 Toyota 2000GT',
      miles: '14,900 miles',
      image: car4Img,
    },
    {
      id: 5,
      price: '$39 000',
      title: '1967 Toyota 2000GT',
      miles: '14,900 miles',
      image: car5Img,
    },
  ];

  return (
    <section id="cars" className="cargrid-section">
      <div className="cargrid-container">
        {cars.map((car) => (
          <div 
            key={car.id} 
            className="car-card"
            onClick={() => onSelectCar && onSelectCar(car)}
          >
            <img src={car.image} alt={car.title} className="car-card-img" />
            <div className="car-card-overlay">
              <div className="car-card-header">
                <span className="car-price">{car.price}</span>
                <h3 className="car-title syne-heading">{car.title}</h3>
              </div>
              <div className="car-card-footer">
                <button 
                  className="btn-pill btn-pill-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onOpenModal) onOpenModal();
                  }}
                >
                  Rent <span className="arrow-icon">↗</span>
                </button>
                <span className="pill-info-miles">{car.miles}</span>
              </div>
            </div>
          </div>
        ))}

        <div 
          className="car-card car-card-cta"
          onClick={() => onNavigate && onNavigate('cars')}
        >
          <div className="car-cta-bg-wrapper">
            <img src={carWatermarkImg} alt="Classic car illustration" className="car-cta-img" />
          </div>
          <div className="car-card-overlay car-card-overlay-cta">
            <div className="car-card-footer">
              <button className="btn-pill btn-pill-white">
                All cars <span className="arrow-icon">↗</span>
              </button>
              <span className="pill-info-miles pill-info-cta">29 more cars</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
