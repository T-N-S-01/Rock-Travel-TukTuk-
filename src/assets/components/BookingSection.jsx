import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';


const BookingSection = () => {
  const location = useLocation();
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    date: '',
    package: 'Galle Heritage Circuit',
    vehicle: 'Classic TukTuk'
  });

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      const storedPackage = window.sessionStorage.getItem('preferredPackage');
      const storedVehicle = window.sessionStorage.getItem('preferredVehicle');

      if (storedPackage || storedVehicle) {
        setFormState((prev) => ({
          ...prev,
          ...(storedPackage ? { package: storedPackage } : {}),
          ...(storedVehicle ? { vehicle: storedVehicle } : {})
        }));
      }

      if (storedPackage) {
        window.sessionStorage.removeItem('preferredPackage');
      }

      if (storedVehicle) {
        window.sessionStorage.removeItem('preferredVehicle');
      }
    } catch (error) {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (location.hash === '#booking') {
      const bookingSection = document.getElementById('booking');
      bookingSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [location]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Replace with API call when backend is available
    alert(`Thank you ${formState.name}, we will confirm your ${formState.vehicle} booking shortly!`);
  };

  return (
    <section className="booking-section" id="booking">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="booking-head">
              <h1>Book Your Journey</h1>
            </div>
            <div className="booking-content">
              <h2 className="section-title">Ready for your next ride?</h2>
              <p className="section-lead">
                Book a premium TukTuk in less than a minute. Select your preferred package
                and travel date, and our concierge team will handle the rest.
              </p>
              <ul className="benefits-list">
                <li>24/7 customer support</li>
                <li>Professional drivers</li>
                <li>Flexible cancellation</li>
                <li>Rain or shine guarantee</li>
              </ul>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="booking-card card booking-form-container">
              <div className="card-body">
                <h3 className="card-title">Instant Booking</h3>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      placeholder="John Doe"
                      value={formState.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="date" className="form-label">Travel Date</label>
                    <input
                      type="date"
                      className="form-control"
                      id="date"
                      name="date"
                      value={formState.date}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="package" className="form-label">Package</label>
                    <select
                      id="package"
                      name="package"
                      className="form-select"
                      value={formState.package}
                      onChange={handleChange}
                    >
                      <option value="Galle Heritage Circuit">Galle Heritage Circuit</option>
                      <option value="Koggala Lagoon Drift">Koggala Lagoon Drift</option>
                      <option value="Unawatuna Coastal Glow">Unawatuna Coastal Glow</option>
                      <option value="Custom Charter">Custom Charter</option>
                    </select>
                  </div>
                  <div className="mb-4">
                    <label htmlFor="vehicle" className="form-label">Preferred Vehicle</label>
                    <select
                      id="vehicle"
                      name="vehicle"
                      className="form-select"
                      value={formState.vehicle}
                      onChange={handleChange}
                    >
                      <option value="Classic TukTuk">Classic TukTuk</option>
                      <option value="Heritage Luxe">Heritage Luxe</option>
                      <option value="Sunset Cruiser">Sunset Cruiser</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-primary w-100">
                    Confirm Booking
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
