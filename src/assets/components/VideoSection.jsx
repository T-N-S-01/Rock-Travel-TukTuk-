import React from 'react';

const VideoSection = () => {
  return (
    <section className="video-section">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <div className="video-content">
              <p className="eyebrow-text">Experience it</p>
              <h2 className="section-title">See how the city feels from a TukTuk</h2>
              <p className="section-lead">
                Hop onboard for a quick preview of our guided adventures. From hidden alleyways
                to iconic beachfront sunsets, every ride is curated to feel cinematic.
              </p>
              <ul className="highlight-list">
                <li>Local storytellers as drivers</li>
                <li>Complimentary refreshments</li>
                <li>Safety-first fleet inspections</li>
              </ul>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="video-wrapper">
              <iframe
                title="TukTuk experience"
                src="https://www.youtube.com/embed/jf6JTfFgWok"// video url
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
