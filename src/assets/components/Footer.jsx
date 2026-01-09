import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <h3 className="footer-logo">Rock<span>Travel</span></h3>
            <p>
              Curated experiences across Sri Lanka with premium TukTuk fleets, professional drivers,
              and concierge-level planning.
            </p>
          </div>
          <div className="col-md-4">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/about">About</Link></li>
              <li><Link to="/packages">Packages</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h4>Contact</h4>
            <ul className="contact-list">
              <li>Address: 21 Marine Drive, Colombo</li>
              <li>Phone: +94 77 555 1212</li>
              <li>Email: hello@rocktravel.com</li>
            </ul>
            <p className="copyright">© {new Date().getFullYear()} Rock Travel</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
