import React, { useState } from 'react';
import coastA from '../image/coastA.jpg';
import coastB from '../image/coastB.jpg';
import coastC from '../image/coastC.jpg';
import coastD from '../image/coastD.jpg';
import coastE from '../image/coastE.webp';
import coastF from '../image/coastF.jpg';
import costG from '../image/costG.jpg';
import coastH from '../image/coastH.jpg';
import foodShotA from '../image/foodA.avif';
import foodShotB from '../image/foodB.jpg';
import foodShotC from '../image/foodC.jpg';
import foodShotD from '../image/foodD.jpg';
import foodShotE from '../image/foodE.webp';
import foodShotF from '../image/foodF.jpg';
import foodShotG from '../image/foodG.jpg';
import foodShotH from '../image/foodH.jpg';
import foodShotI from '../image/foodI.jpg';
import galleA from '../image/galleA.webp';
import galleB from '../image/galleB.jpg';
import galleC from '../image/galleC.jpeg';
import galleD from '../image/galleD.jpg';
import galleE from '../image/galleE.jpg';
import galleF from '../image/galleF.jpg';
import galleG from '../image/galleG.jpg';
import galleH from '../image/galleH.jpg';
import snorkelingA from '../image/snorkelingA.jpg';
import snorkelingB from '../image/snorkelingB.jpg';
import snorkelingC from '../image/snorkelingC.jpg';
import snorkelingD from '../image/snorkelingD.jpg';
import snorkelingE from '../image/snorkelingE.jpg';
import snorkelingF from '../image/snorkelingF.jpg';
import snorkelingG from '../image/snorkelingG.jpg';
import snorkelingH from '../image/snorkelingH.avif';
import snorkelingI from '../image/snorkelingI.jpg';
import snorkelingJ from '../image/snorkelingJ.jpg';

const galleryCollections = [
  {
    title: 'Coastal Convoys',
    description: 'Golden-hour cruises along the southern belt and surf-town stopovers.',
    shots: 8,
    thumbnails: [coastA, coastB, coastC, coastD, coastE, coastF, costG, coastH]
  },
  {
    title: 'Island Foods',
    description: 'Night-market bites, toddy tastings, and chef-led dining rides.',
    shots: 9,
    thumbnails: [foodShotA, foodShotB, foodShotC, foodShotD, foodShotE, foodShotF, foodShotG, foodShotH, foodShotI]
  },
  {
    title: 'Galle Vignettes',
    description: 'Heritage facades, fort ramparts, and street sessions with our media crew.',
    shots: 8,
    thumbnails: [galleA, galleB, galleC, galleD, galleE, galleF, galleG, galleH]
  },
  {
    title: 'Snorkeling Tours',
    description: 'Underwater photo calls with reef life and shipwreck dives.',
    shots: 10,
    thumbnails: [snorkelingA, snorkelingB, snorkelingC, snorkelingD, snorkelingE, snorkelingF, snorkelingG, snorkelingH, snorkelingI, snorkelingJ]
  }
];

const GalleryPage = () => {
  const [activeShot, setActiveShot] = useState(null);

  const openShot = (src, title, index) => {
    setActiveShot({ src, title, index });
  };

  const closeShot = () => setActiveShot(null);

  return (
    <section className="gallery-page page-shell">
      <div className="container">
        <header className="page-header">
          <p className="eyebrow-text">Gallery</p>
          <h1>Stories from the road</h1>
          <p>Browse curated sets from recent Rock Travel adventures across Sri Lanka.</p>
        </header>
        <div className="row g-4">
          {galleryCollections.map((collection) => (
            <div className="col-md-4" key={collection.title}>
              <div className="card h-100 gallery-collection-card">
                <div className="shot-grid">
                  {collection.thumbnails.map((thumb, index) => (
                    <button
                      type="button"
                      className="shot-thumb"
                      key={`${collection.title}-shot-${index}`}
                      onClick={() => openShot(thumb, collection.title, index + 1)}
                    >
                      <img src={thumb} alt={`${collection.title} shot ${index + 1}`} loading="lazy" />
                      <span className="shot-index">#{index + 1}</span>
                    </button>
                  ))}
                </div>
                <div className="card-body">
                  <span className="badge badge-primary">{collection.shots} shots</span>
                  <h3 className="card-title">{collection.title}</h3>
                  <p className="card-text">{collection.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeShot && (
        <div className="shot-lightbox" role="dialog" aria-modal="true" onClick={closeShot}>
          <div className="shot-lightbox-content" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="shot-lightbox-close" onClick={closeShot} aria-label="Close image">
              &times;
            </button>
            <img src={activeShot.src} alt={`${activeShot.title} detail ${activeShot.index}`} />
            <p className="shot-lightbox-caption">
              {activeShot.title} &mdash; Shot #{activeShot.index}
            </p>
            <a
              className="btn btn-outline-light"
              href={activeShot.src}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open full size
            </a>
          </div>
        </div>
      )}
    </section>
  );
};

export default GalleryPage;
