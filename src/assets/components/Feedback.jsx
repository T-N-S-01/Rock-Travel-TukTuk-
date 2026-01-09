import React from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Nadia Perera',
    role: 'Event Planner',
    quote:
      'We booked three TukTuks for a corporate treasure hunt. The drivers were punctual and added so much personality to the experience.',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 2,
    name: 'Leo Fernando',
    role: 'Travel Blogger',
    quote:
      'Hands down the most fun way to move through Colombo. Smooth booking and immaculate vehicles.',
    avatar: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 3,
    name: 'Jasmine Deen',
    role: 'Bride-to-be',
    quote:
      'We surprised our guests with TukTuk shuttles for our wedding. It became the highlight of the day!',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
  }
];

const Feedback = () => {
  return (
    <section className="feedback-section">
      <div className="container">
        <div className="section-heading text-center">
          <p className="eyebrow-text">Loved by locals & travelers</p>
          <h2 className="section-title">What our riders say</h2>
        </div>
        <div className="row g-4">
          {testimonials.map((testimonial) => (
            <div className="col-md-6 col-lg-4" key={testimonial.id}>
              <div className="card card-testimonial h-100">
                <div className="testimonial-content">
                  <p>{testimonial.quote}</p>
                </div>
                <div className="testimonial-author">
                  <img className="author-avatar" src={testimonial.avatar} alt={testimonial.name} />
                  <div className="author-info">
                    <p className="author-name">{testimonial.name}</p>
                    <p className="author-role">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Feedback;
