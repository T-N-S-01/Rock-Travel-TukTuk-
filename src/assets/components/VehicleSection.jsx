import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import classicTuk from '../image/3w.jpeg';
import heritageLuxe from '../image/3w2.png';
import sunsetCruiser from '../image/3w3.png';


const VehicleCard = ({ vehicle, onBook }) => {
  const [activeImageIndex, setActiveImageIndex] = React.useState(0);

  const cycleImage = (direction) => {
    setActiveImageIndex((prev) => {
      const next = prev + direction;
      if (next < 0) return vehicle.gallery.length - 1;
      if (next >= vehicle.gallery.length) return 0;
      return next;
    });
  };

  return (
    <div className="vehicle-card card h-100">
      <div className="vehicle-image-wrapper">
        <img
          src={vehicle.gallery[activeImageIndex]}
          className="card-img-top vehicle-image"
          alt={`${vehicle.name} view ${activeImageIndex + 1}`}
        />
        {vehicle.gallery.length > 1 && (
          <>
            <button
              type="button"
              className="image-nav prev"
              aria-label={`Show previous ${vehicle.name} photo`}
              onClick={() => cycleImage(-1)}
            >
              {'<'}
            </button>
            <button
              type="button"
              className="image-nav next"
              aria-label={`Show next ${vehicle.name} photo`}
              onClick={() => cycleImage(1)}
            >
              {'>'}
            </button>
          </>
        )}
      </div>
      {vehicle.gallery.length > 1 && (
        <div className="image-indicators" aria-label={`${vehicle.name} photo selector`}>
          {vehicle.gallery.map((_, index) => (
            <button
              type="button"
              key={index}
              className={`indicator-dot${index === activeImageIndex ? ' active' : ''}`}
              aria-label={`Show ${vehicle.name} photo ${index + 1}`}
              onClick={() => setActiveImageIndex(index)}
            />
          ))}
        </div>
      )}
      <div className="card-body">
        <h5 className="card-title">{vehicle.name}</h5>
        {vehicle.description && <p className="vehicle-description">{vehicle.description}</p>}
        <ul className="features-list">
          {vehicle.features.map((feature, i) => (
            <li key={i}>{feature}</li>
          ))}
        </ul>
        {vehicle.specs && (
          <div className="vehicle-specs">
            {vehicle.specs.capacity && (
              <div className="spec-item">
                <small className="spec-label">Capacity</small>
                <span className="spec-value">{vehicle.specs.capacity}</span>
              </div>
            )}
            {vehicle.specs.range && (
              <div className="spec-item">
                <small className="spec-label">Range</small>
                <span className="spec-value">{vehicle.specs.range}</span>
              </div>
            )}
            {vehicle.specs.highlight && (
              <div className="spec-item">
                <small className="spec-label">Best For</small>
                <span className="spec-value">{vehicle.specs.highlight}</span>
              </div>
            )}
          </div>
        )}
        <div className="price">{vehicle.price}</div>
        <button className="btn btn-primary w-100" type="button" onClick={onBook}>
          Book Now
        </button>
      </div>
    </div>
  );
};

const VehicleSection = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToBooking = () => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.location.hash = 'booking';
    }
  };

  const handleBookVehicle = (vehicleName) => {
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.setItem('preferredVehicle', vehicleName);
      } catch (error) {
        // ignore storage errors
      }
    }

    if (location.pathname === '/') {
      scrollToBooking();
    } else {
      navigate('/#booking');
    }
  };

  const vehicles = [
    {
      id: 1,
      name: "Classic TukTuk",
      gallery: [classicTuk, heritageLuxe, sunsetCruiser],
      features: ["3 Seater", "Eco-friendly", "GPS Navigation"],
      description: "Perfect for city explorers looking to weave through coastal lanes with a breeze.",
      specs: {
        capacity: "Up to 3 guests",
        range: "80 km",
        highlight: "City sightseeing"
      },
      price: "$25 / day"
    },
    {
      id: 2,
      name: "Heritage Luxe",
      gallery: [heritageLuxe,classicTuk, sunsetCruiser],
      features: ["Hand-crafted interiors", "Premium audio", "Complimentary refreshments"],
      description: "Ride in elegance with bespoke detailing and premium comfort touches.",
      specs: {
        capacity: "2 guests + chauffeur",
        range: "100 km",
        highlight: "Celebrations"
      },
      price: "$45 / day"
    },
    {
      id: 3,
      name: "Sunset Cruiser",
      gallery: [sunsetCruiser,classicTuk,heritageLuxe],
      features: ["Panoramic roof", "Mood lighting", "USB charging"],
      description: "Chase golden hours with an open design that's built for scenic routes.",
      specs: {
        capacity: "4 guests",
        range: "120 km",
        highlight: "Sunset tours"
      },
      price: "$55 / day"
    },
    // {
    //   id: 4,
    //   name: "Adventure Pro",
    //   image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=700&q=80",
    //   features: ["All-terrain tires", "Waterproof covers", "Action camera mount"],
    //   price: "$60 / day"
    // },
    // {
    //   id: 5,
    //   name: "Wedding Edition",
    //   image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=700&q=80",
    //   features: ["Custom floral decor", "Champagne cooler", "Driver in ceremonial attire"],
    //   price: "From $180 / event"
    // },
    // {
    //   id: 6,
    //   name: "Corporate Fleet",
    //   image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=700&q=80",
    //   features: ["Fleet branding", "Coordinated drivers", "Concierge support"],
    //   price: "Quote on request"
    // }
  ];

  return (
    <section className="vehicle-section">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-4 fw-bold">Our vehicles</h2>
          <p className="lead">Choose from our premium collection of TukTuks</p>
        </div>
        <div className="row">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="col-lg-4 col-md-6 mb-4">
              <VehicleCard vehicle={vehicle} onBook={() => handleBookVehicle(vehicle.name)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VehicleSection;