import React from 'react';
import tw from '../image/aboutp1.jpg';
import twSecondary from '../image/aboutp2.jpg';

const highlights = [
  {
    title: 'Handpicked Fleet',
    body: 'From retro classics to wedding-ready showpieces, every TukTuk is restored, detailed, and inspected weekly.'
  },
  {
    title: 'Local Storytellers',
    body: 'Our drivers are trained hosts who double as cultural insiders, unlocking alleyway eats and secret photo spots.'
  },
  {
    title: 'Concierge Planning',
    body: 'Dedicated planners craft everything from treasure hunts to brand activations backed by 24/7 support.'
  }
];

const timeline = [
  { year: '2015', detail: 'Started with three TukTuks offering curated foodie rides across Colombo.' },
  { year: '2018', detail: 'Expanded to island-wide wedding convoys and sunset beach shuttles.' },
  { year: '2022', detail: 'Launched corporate experiences, serving 120+ brand activations.' }
];

const values = [
  { label: 'Craftsmanship', copy: 'Every ride is tuned, upholstered, and scented for five-star comfort.' },
  { label: 'Safety', copy: 'Daily checklists, GPS tracking, and rain-ready gear keep guests protected.' },
  { label: 'Community', copy: 'We reinvest a portion of every booking into driver education and urban greening.' }
];

const About = () => {
  return (
    <section className="about-page page-shell">
      <div className="container">
        <header className="page-header text-center">
          <p className="eyebrow-text">The Rock Travel story</p>
          <h1>Designing cinematic city rides since 2015</h1>
          <p>
            Rock Travel began as a passion project between lifelong friends obsessed with design, storytelling, and
            the unmistakable buzz of Colombo streets. Today we orchestrate boutique journeys for travelers, couples,
            and brands that want something more memorable than a shuttle bus.
          </p>
        </header>

        <div className="row about-grid align-items-center g-5">
          <div className="col-lg-6">
            <div className="about-copy">
              <h2>Crafted experiences on three wheels</h2>
              <p>
                We obsess over the details — from sourcing vintage upholstery to scripting playlists that match the
                neighborhood you are gliding through. Our concierge team curates each ride so it feels tailored, whether
                you are toasting a proposal, hosting investors, or treating your travel community.
              </p>
              <ul className="about-list">
                <li>Private chauffeurs fluent in English, Sinhala, and Tamil.</li>
                <li>In-ride amenities including chilled towels, Bluetooth audio, and photo props.</li>
                <li>Flexible itineraries with live dispatch support for last-minute detours.</li>
              </ul>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="about-photo-stack">
              <img
                src={tw}
                alt="TukTuk along coastal road"
                className="photo primary"
              />
              <img
                src={twSecondary}
                alt="Driver preparing TukTuk"
                className="photo secondary"
              />
            </div>
          </div>
        </div>

        <div className="stats-bar">
          <div>
            <span className="stat">10K+</span>
            <p>Sunrise and sunset rides orchestrated</p>
          </div>
          <div>
            <span className="stat">120+</span>
            <p>Corporate experiences & brand launches</p>
          </div>
          <div>
            <span className="stat">4.9 / 5</span>
            <p>Average guest rating across platforms</p>
          </div>
        </div>

        <div className="about-highlights row g-4">
          {highlights.map((item) => (
            <div className="col-md-4" key={item.title}>
              <div className="card h-100">
                <div className="card-body">
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-text">{item.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row g-5 about-timeline">
          <div className="col-lg-6">
            <h2>Moments that define us</h2>
            <ul className="timeline list-unstyled">
              {timeline.map((event) => (
                <li key={event.year}>
                  <span className="year">{event.year}</span>
                  <p>{event.detail}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-lg-6">
            <h2>What guides every ride</h2>
            <div className="values-grid">
              {values.map((value) => (
                <div className="value-card" key={value.label}>
                  <h3>{value.label}</h3>
                  <p>{value.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="callout card mt-5">
          <div className="card-body d-flex flex-column flex-md-row align-items-md-center justify-content-between">
            <div>
              <h3>Ready to craft your moment?</h3>
              <p>Share your occasion and our concierge team will reply with a tailored route within 24 hours.</p>
            </div>
            <a className="btn btn-primary" href="/contact">Plan with us</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;