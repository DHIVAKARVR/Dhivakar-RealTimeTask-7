import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CarGrid from './components/CarGrid';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import FAQ from './components/FAQ';
import WhereToFindUs from './components/WhereToFindUs';
import Footer from './components/Footer';

import CarsPage from './pages/CarsPage';
import CarDetailPage from './pages/CarDetailPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ContactsPage from './pages/ContactsPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';

import ConnectModal from './components/ConnectModal';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedServiceId, setSelectedServiceId] = useState('shipping');
  const [selectedCar, setSelectedCar] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleNavigate = (view, extraParam) => {
    setCurrentView(view);
    if (view === 'service-detail' && extraParam) {
      setSelectedServiceId(extraParam);
    }
    if (view === 'car-detail' && extraParam) {
      setSelectedCar(extraParam);
    }

    if (view === 'home' && extraParam) {
      setTimeout(() => {
        const targetElement = document.getElementById(extraParam);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectCar = (car) => {
    setSelectedCar(car);
    setCurrentView('car-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="main-app-wrapper">
      <Navbar 
        activeView={currentView} 
        onNavigate={handleNavigate}
        onOpenModal={() => setIsModalOpen(true)}
      />

      <main key={currentView} className="page-view-wrapper">
        {currentView === 'home' && (
          <>
            <Hero onFindCarClick={() => handleNavigate('cars')} />
            <CarGrid 
              onSelectCar={handleSelectCar}
              onNavigate={handleNavigate}
              onOpenModal={() => setIsModalOpen(true)}
            />
            <AboutUs />
            <Services 
              onNavigate={handleNavigate}
              onOpenModal={() => setIsModalOpen(true)}
            />
            <FAQ />
            <WhereToFindUs onOpenModal={() => setIsModalOpen(true)} />
          </>
        )}

        {currentView === 'cars' && (
          <CarsPage 
            onSelectCar={handleSelectCar}
            onOpenModal={() => setIsModalOpen(true)}
          />
        )}

        {currentView === 'services' && (
          <ServicesPage 
            onNavigate={handleNavigate}
            onOpenModal={() => setIsModalOpen(true)}
          />
        )}

        {currentView === 'car-detail' && (
          <CarDetailPage 
            car={selectedCar}
            onOpenModal={() => setIsModalOpen(true)}
          />
        )}

        {currentView === 'service-detail' && (
          <ServiceDetailPage 
            serviceId={selectedServiceId}
            onOpenModal={() => setIsModalOpen(true)}
          />
        )}

        {currentView === 'contacts' && (
          <ContactsPage 
            onOpenModal={() => setIsModalOpen(true)}
          />
        )}

        {currentView === 'login' && (
          <LoginPage onNavigate={handleNavigate} />
        )}

        {currentView === 'signup' && (
          <SignupPage onNavigate={handleNavigate} />
        )}

        {currentView === 'forgot-password' && (
          <ForgotPasswordPage onNavigate={handleNavigate} />
        )}

        {currentView === 'reset-password' && (
          <ResetPasswordPage onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ConnectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}

export default App;
