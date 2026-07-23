import React from 'react';
import './CarDetailPage.css';
import mainCarImg from '../Rectangle 12 (1).svg';
import subCarImg1 from '../Rectangle 12.svg';
import subCarImg2 from '../Rectangle 13.svg';
import mapImg from '../Rectangle 15.svg';

export default function CarDetailPage({ car, onOpenModal }) {
  const carTitle = car?.title || '1967 Toyota 2000GT';
  const carPrice = car?.price || '$39 000';
  const carMiles = car?.miles || '14,900 miles';
  const displayImg = car?.image || mainCarImg;

  return (
    <div className="car-detail-page section-padding">
      <div className="app-container">
        <div className="car-detail-header">
          <h1 className="car-detail-title syne-heading">{carTitle}</h1>
          <span className="car-detail-price syne-heading">{carPrice}</span>
        </div>

        <div className="car-gallery-grid">
          <div className="main-gallery-item">
            <img src={displayImg} alt={carTitle} className="main-gallery-img" />
          </div>
          <div className="sub-gallery-column">
            <img src={subCarImg1} alt={`${carTitle} secondary view 1`} className="sub-gallery-img" />
            <img src={subCarImg2} alt={`${carTitle} secondary view 2`} className="sub-gallery-img" />
          </div>
        </div>

        <div className="car-detail-body">
          <div className="car-specs-card">
            <h3 className="specs-card-title syne-heading">Specifications</h3>
            <ul className="specs-list">
              <li>
                <span className="spec-label">Year</span>
                <span className="spec-value">1967</span>
              </li>
              <li>
                <span className="spec-label">Mileage</span>
                <span className="spec-value">{carMiles}</span>
              </li>
              <li>
                <span className="spec-label">Transmission</span>
                <span className="spec-value">5-Speed Manual</span>
              </li>
              <li>
                <span className="spec-label">Engine</span>
                <span className="spec-value">2.0 L DOHC Inline-Six</span>
              </li>
              <li>
                <span className="spec-label">Exterior Color</span>
                <span className="spec-value">Solar Red</span>
              </li>
              <li>
                <span className="spec-label">Interior Color</span>
                <span className="spec-value">Black Leather</span>
              </li>
              <li>
                <span className="spec-label">VIN</span>
                <span className="spec-value">MF10-10142</span>
              </li>
            </ul>
          </div>

          <div className="car-desc-col">
            <div className="car-description-block">
              <p>
                The {carTitle} is widely celebrated as Japan's first true supercar. Developed in collaboration 
                with Yamaha, this ultra-rare grand tourer combines sleek aerodynamic styling with exceptional engineering, 
                offering a pure, unfiltered vintage driving experience.
              </p>
              <p>
                Maintained in pristine collector condition, this vehicle retains its original numbers-matching engine, 
                meticulously preserved interior trim, and flawless mechanical setup ready for rally events or private collections.
              </p>
            </div>

            <div className="car-cta-wrapper">
              <button 
                className="btn-pill btn-pill-dark car-deliver-btn"
                onClick={onOpenModal}
              >
                Deliver the car
              </button>
            </div>
          </div>
        </div>

        <div className="car-detail-map-section">
          <div className="map-info-header">
            <h3 className="syne-heading">Location</h3>
            <p className="map-address">161 Trumpeter Ave, Soldotna, Alaska</p>
          </div>
          <div className="car-map-frame">
            <img src={mapImg} alt="Location map" className="car-map-img" />
          </div>
        </div>
      </div>
    </div>
  );
}
