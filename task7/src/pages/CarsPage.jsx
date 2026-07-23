import React, { useState } from 'react';
import './CarsPage.css';

import car1Img from '../Rectangle 12.svg';
import car2Img from '../Rectangle 13.svg';
import car3Img from '../Rectangle 12 (1).svg';
import car4Img from '../Rectangle 13 (1).svg';
import car5Img from '../Rectangle 12 (2).svg';

export default function CarsPage({ onSelectCar, onOpenModal }) {
  const carsCatalog = [
    { id: 1, title: '1967 Toyota 2000GT', price: '$39 000', miles: '14,900 miles', image: car1Img },
    { id: 2, title: '1967 Toyota 2000GT', price: '$66 700', miles: '14,900 miles', image: car2Img },
    { id: 3, title: '1967 Toyota 2000GT', price: '$39 000', miles: '14,900 miles', image: car3Img },
    { id: 4, title: '1967 Toyota 2000GT', price: '$66 700', miles: '14,900 miles', image: car4Img },
    { id: 5, title: '1967 Toyota 2000GT', price: '$39 000', miles: '14,900 miles', image: car1Img },
    { id: 6, title: '1967 Toyota 2000GT', price: '$66 700', miles: '14,900 miles', image: car5Img },
    { id: 7, title: '1967 Toyota 2000GT', price: '$39 000', miles: '14,900 miles', image: car5Img },
    { id: 8, title: '1967 Toyota 2000GT', price: '$66 700', miles: '14,900 miles', image: car4Img },
    { id: 9, title: '1967 Toyota 2000GT', price: '$39 000', miles: '14,900 miles', image: car1Img },
    { id: 10, title: '1967 Toyota 2000GT', price: '$66 700', miles: '14,900 miles', image: car5Img },
    { id: 11, title: '1967 Toyota 2000GT', price: '$39 000', miles: '14,900 miles', image: car3Img },
    { id: 12, title: '1967 Toyota 2000GT', price: '$66 700', miles: '14,900 miles', image: car4Img },
    { id: 13, title: '1967 Toyota 2000GT', price: '$39 000', miles: '14,900 miles', image: car1Img },
    { id: 14, title: '1967 Toyota 2000GT', price: '$66 700', miles: '14,900 miles', image: car5Img },
    { id: 15, title: '1967 Toyota 2000GT', price: '$39 000', miles: '14,900 miles', image: car3Img },
    { id: 16, title: '1967 Toyota 2000GT', price: '$66 700', miles: '14,900 miles', image: car4Img },
  ];

  return (
    <div className="cars-page section-padding">
      <div className="app-container">
        <div className="cars-page-header">
          <h1 className="cars-page-title syne-heading">Our cars</h1>
          <button className="btn-pill btn-pill-outline-dark cars-filter-btn">
            32 cars
          </button>
        </div>

        <div className="cars-page-grid">
          {carsCatalog.map((car) => (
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
        </div>
      </div>
    </div>
  );
}
