import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import unawatunaImage from '../image/unawatuna.webp';
import sunsrtImage from '../image/sunset.jpg';
import FoodImage from '../image/Foods.jpg';
import GalleImage from '../image/galle.jpg';
import KoggalaImage from '../image/koggala.jpeg';
import snorkelingImage from '../image/snorkeling.jpg';

const galleryItems = [
  {
    id: 1,
    title: 'Unawatuna Beach',
    image: unawatunaImage,
    location: 'Unawatuna Bay',
    duration: 'Sunrise Dip',
    category: 'Coast',
    highlight: 'Private dawn swim with floating breakfast trays.',
    featured: true
  },
  {
    id: 2,
    title: 'Sunset Express',
    image: sunsrtImage,
    location: 'Unawatuna Sunset',
    duration: 'Golden Hour',
    category: 'Sunset',
    highlight: 'Champagne picnic with live acoustic duo.'
  },
  {
    id: 3,
    title: 'Foods and Drinks',
    image: FoodImage,
    location: 'Unawatuna Town',
    duration: 'Full Day',
    category: 'Foods',
    highlight: 'Best seafood and tropical fruits in town.'
  },
  {
    id: 4,
    title: 'Galle',
    image: GalleImage,
    location: 'Galle Fort',
    duration: 'Full Day',
    category: 'Galle',
    highlight: 'Galle fort exploration with local guide.'
  },
  {
    id: 5,
    title: 'Koggala',
    image: KoggalaImage,
    location: 'Koggala Estate',
    duration: 'Full Day',
    category: 'Koggala',
    highlight: 'Koggala lake tour with boat ride and birdwatching.'
  },
  {
    id: 6,
    title: 'snorkeling Tour',
    image: snorkelingImage,
    location: 'Unawatuna',
    duration: '5 Hours',
    category: 'Snorkeling',
    highlight: 'Snorkeling adventure to explore vibrant coral reefs.',
    featured: true
  }
];

const Gallery = () => {
  const filters = useMemo(() => ['All', ...new Set(galleryItems.map((item) => item.category))], []);
  const [activeFilter, setActiveFilter] = useState(filters[0]);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') return galleryItems;
    return galleryItems.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <section className="gallery-section">
      <div className="container">
        <div className="section-heading text-center">
          <p className="eyebrow-text">Captured Moments</p>
          <h2 className="section-title">Highlights from recent rides</h2>
          <p>
            A rotating curation of sunrise convoys, branded pop-ups, and sunset escapes captured by our in-house media team.
          </p>
        </div>

        <div className="gallery-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`filter-chip ${filter === activeFilter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredItems.map((item) => (
            <article className={`gallery-card ${item.featured ? 'featured' : ''}`} key={item.id}>
              <div className="gallery-image" style={{ backgroundImage: `url(${item.image})` }}></div>
              <div className="gallery-overlay">
                <span className="gallery-tag">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.highlight}</p>
                <ul className="gallery-meta list-unstyled">
                  <li>{item.location}</li>
                  <li>{item.duration}</li>
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="gallery-cta text-center">
          <p>Want the full experience guide with itineraries and vendor credits?</p>
          <Link className="btn btn-primary" to="/gallery">
            View full gallery
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
