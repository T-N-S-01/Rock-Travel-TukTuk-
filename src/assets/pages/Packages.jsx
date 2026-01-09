import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import galleHero from '../image/galleA.webp';
import galleStreets from '../image/galleB.jpg';
import galleCoast from '../image/galleC.jpeg';
import koggalaHero from '../image/koggala.jpeg';
import koggalaLagoon from '../image/coastB.jpg';
import koggalaSunset from '../image/coastC.jpg';
import unawatunaHero from '../image/unawatuna.webp';
import unawatunaBeach from '../image/coastD.jpg';
import unawatunaSwing from '../image/coastF.jpg';

const packages = [
  {
    name: 'Galle Heritage Circuit',
    description:
      'Glide past Dutch-era ramparts, artisanal boutiques, and lighthouse vistas with curated storytellers at every stop.',
    price: '$110 per ride',
    perks: ['Heritage storyteller', 'Cold-pressed juices', 'Priority fort access'],
    location: 'Galle Fort · Lighthouse',
    duration: '4 hrs · Late morning',
    hero: galleHero,
    gallery: [galleStreets, galleCoast]
  },
  {
    name: 'Koggala Lagoon Drift',
    description:
      'A lagoon-to-lake escape featuring cinnamon trails, stilt fishermen, and sunset tapas aboard floating decks.',
    price: '$185 private tour',
    perks: ['Lagoon tapas set', 'Cinnamon workshop', 'Sunset skipper'],
    location: 'Koggala Lake · Spice Isles',
    duration: '6 hrs · Golden hour',
    hero: koggalaHero,
    gallery: [koggalaLagoon, koggalaSunset]
  },
  {
    name: 'Unawatuna Coastal Glow',
    description:
      'Beach club-hopping along palm fringed bends with snorkel interludes and twilight bonfire service.',
    price: '$150 sunset pairing',
    perks: ['Snorkel concierge', 'Beach bonfire kit', 'Live percussion duo'],
    location: 'Unawatuna · Jungle Beach',
    duration: '5 hrs · Sunset',
    hero: unawatunaHero,
    gallery: [unawatunaBeach, unawatunaSwing]
  }
];

const Packages = () => {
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

  const handleBookNow = (packageName) => {
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.setItem('preferredPackage', packageName);
      } catch (error) {
        // Ignore storage failures (e.g., private mode)
      }
    }

    if (location.pathname === '/') {
      scrollToBooking();
      return;
    }

    navigate('/', { replace: false });
    setTimeout(scrollToBooking, 200);
  };

  return (
    <section className="packages-page page-shell">
      <div className="container">
        <header className="page-header text-center">
          <p className="eyebrow-text">Coastal signatures</p>
          <h1>Choose your Galle coast story</h1>
          <p>Every itinerary includes professional drivers, premium audio, concierge support, and on-ground hosts.</p>
        </header>
        <div className="row g-4">
          {packages.map((pkg) => (
            <div className="col-md-4" key={pkg.name}>
              <div className="card package-card h-100">
                <div className="package-media">
                  <img src={pkg.hero} alt={pkg.name} className="package-hero" />
                  <div className="package-meta">
                    <span className="meta-pill">{pkg.location}</span>
                    <span className="meta-pill">{pkg.duration}</span>
                  </div>
                </div>
                <div className="package-gallery" aria-label={`${pkg.name} previews`}>
                  {pkg.gallery.map((image, index) => (
                    <img src={image} alt={`${pkg.name} preview ${index + 1}`} className="gallery-thumb" key={image} />
                  ))}
                </div>
                <div className="card-body">
                  <h3 className="card-title">{pkg.name}</h3>
                  <p className="card-text">{pkg.description}</p>
                  <ul className="perk-list">
                    {pkg.perks.map((perk) => (
                      <li key={perk}>{perk}</li>
                    ))}
                  </ul>
                  <div className="price-tag">{pkg.price}</div>
                  <button
                    type="button"
                    className="btn btn-outline w-100 mt-3"
                    onClick={() => handleBookNow(pkg.name)}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
