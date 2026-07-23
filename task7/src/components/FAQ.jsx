import React, { useState } from 'react';
import './FAQ.css';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(4);

  const faqData = [
    {
      question: 'Do you offer financing options for purchasing classic cars?',
      answer: 'Yes, we offer flexible financing options for classic car purchases through our trusted partner network, customized to suit classic car collectors and buyers.',
    },
    {
      question: 'Are the showcased cars fully restored or in original condition?',
      answer: 'Our inventory includes both fully restored museum-grade classic cars and well-preserved original condition vehicles with documented heritage.',
    },
    {
      question: 'Do you assist with shipping for purchased classic cars?',
      answer: 'Yes, we provide fully insured, nationwide and international enclosed transport options directly to your door.',
    },
    {
      question: 'Are your vintage cars certified or inspected for authenticity?',
      answer: 'Every classic vehicle undergoes a rigorous 150-point inspection and authenticity verification process by certified vintage specialists.',
    },
    {
      question: 'Can I request additional photos before purchasing?',
      answer: 'Yes, we welcome and encourage requests for more detailed photographs or videos of any vehicle in our inventory. Contact our team, and we\'ll arrange the necessary details for your peace of mind.',
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section section-padding">
      <div className="app-container faq-container">
        <div className="faq-left-col">
          <h2 className="faq-title syne-heading">FAQ</h2>
          <button className="btn-pill btn-pill-outline-dark faq-btn">
            Ask a Question <span className="arrow-icon">↗</span>
          </button>
        </div>

        <div className="faq-right-col">
          <div className="faq-accordion-list">
            {faqData.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index} 
                  className={`faq-item ${isOpen ? 'active' : ''}`}
                  onClick={() => toggleFAQ(index)}
                >
                  <div className="faq-question-row">
                    <h3 className="faq-question-text">{item.question}</h3>
                    <span className="faq-toggle-icon">{isOpen ? '−' : '+'}</span>
                  </div>
                  {isOpen && (
                    <div className="faq-answer-row">
                      <p className="faq-answer-text">{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
