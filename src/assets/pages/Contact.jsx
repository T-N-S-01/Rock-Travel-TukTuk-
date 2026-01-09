import React from 'react';

const Contact = () => {
  return (
    <section className="contact-page page-shell">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-5">
            <h1>Contact our concierge team</h1>
            <p>
              Planning a wedding convoy, brand activation, or sunset city tour? Drop a note and we will
              build a bespoke TukTuk itinerary within 24 hours.
            </p>
            <ul className="contact-details">
              <li><strong>Phone:</strong> +94 77 555 1212</li>
              <li><strong>Email:</strong> hello@rocktravel.com</li>
              <li><strong>Office:</strong> 21 Marine Drive, Colombo</li>
            </ul>
          </div>
          <div className="col-lg-7">
            <div className="card shadow-sm">
              <div className="card-body">
                <form>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="contactName">Full Name</label>
                      <input type="text" id="contactName" className="form-control" placeholder="Jane Smith" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="contactEmail">Email</label>
                      <input type="email" id="contactEmail" className="form-control" placeholder="you@example.com" />
                    </div>
                    <div className="col-12">
                      <label className="form-label" htmlFor="contactMessage">Message</label>
                      <textarea id="contactMessage" className="form-control" rows="4" placeholder="Tell us about your event..."></textarea>
                    </div>
                    <div className="col-12">
                      <button className="btn btn-primary" type="button">Send Message</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
