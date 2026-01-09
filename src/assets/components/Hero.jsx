import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import heroBgOne from '../image/hero1.jpg';
import heroBgTwo from '../image/hero2.jpg';
import heroBgThree from '../image/hero3.jpg';
import heroLogo from '../image/logo.png';

const HERO_BACKGROUNDS = [heroBgOne, heroBgTwo, heroBgThree];

const Hero = () => {
  const [currentBg, setCurrentBg] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % HERO_BACKGROUNDS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section">
      <div 
        className="hero-background" 
        style={{ backgroundImage: `url(${HERO_BACKGROUNDS[currentBg]})` }}
      ></div>
      
      <div className="hero-overlay"></div>
      
      <div className="container">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-6">
            <div className="hero-content">
              <h1 className="hero-title animate-fade-in">
                Explore the City in Style with Our 
                <span className="text-accent"> TukTuks</span>
              </h1>
              <p className="hero-subtitle animate-fade-in-delay">
                Affordable, fun, and eco-friendly transportation for your urban adventures. 
                Experience the city like never before with our premium tuk-tuk rental service.
              </p>
              <div className="hero-buttons animate-fade-in-delay-2">
                <button
                  className="btn btn-primary me-3"
                  onClick={() => {
                    const bookingSection = document.getElementById('booking');
                    if (bookingSection) {
                      bookingSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Book Your Ride
                </button>
                <button
                  className="btn btn-outline"
                  onClick={() => navigate('/about')}
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="hero-image-container">
              <img 
                src={heroLogo} 
                alt="TukTuk" 
                className="hero-image animate-float"
              />
            </div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default Hero;