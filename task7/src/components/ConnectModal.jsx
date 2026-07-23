import React, { useState } from 'react';
import './ConnectModal.css';

export default function ConnectModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    phone: '',
    email: '',
    comment: '',
    agreed: false,
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agreed) {
      alert('Please agree with the privacy policy to submit.');
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content-wrapper" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        {submitted ? (
          <div className="modal-success-message">
            <h3 className="syne-heading">Thank you!</h3>
            <p>Your application has been received. We will contact you shortly.</p>
          </div>
        ) : (
          <>
            <h2 className="modal-title syne-heading">
              Connect<br />with us
            </h2>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-grid">
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Name"
                    required
                    className="modal-input"
                  />
                </div>

                <div className="form-group">
                  <input
                    type="text"
                    name="surname"
                    value={formData.surname}
                    onChange={handleChange}
                    placeholder="Surname"
                    required
                    className="modal-input"
                  />
                </div>

                <div className="form-group phone-group">
                  <div className="phone-prefix">
                    <span role="img" aria-label="US Flag">🇺🇸</span>
                    <span className="country-code">+1</span>
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder=""
                    required
                    className="modal-input phone-input"
                  />
                </div>

                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="E-mail"
                    required
                    className="modal-input"
                  />
                </div>

                <div className="form-group full-width">
                  <input
                    type="text"
                    name="comment"
                    value={formData.comment}
                    onChange={handleChange}
                    placeholder="Comment"
                    className="modal-input"
                  />
                </div>
              </div>

              <div className="modal-actions-row">
                <button type="submit" className="btn-pill btn-pill-dark modal-submit-btn">
                  Contact me
                </button>

                <label className="privacy-checkbox-label">
                  <input
                    type="checkbox"
                    name="agreed"
                    checked={formData.agreed}
                    onChange={handleChange}
                    required
                  />
                  <span>I agree with the privacy policy</span>
                </label>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
