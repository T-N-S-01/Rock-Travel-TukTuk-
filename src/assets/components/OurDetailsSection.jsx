import React from 'react';
import { Link } from 'react-router-dom';

const assurancePoints = [
	'Government-licensed chauffeurs with multilingual support',
	'Complimentary concierge hotline for routes, dining, and events',
	'On-board GPS tracking plus 24/7 roadside assistance',
	'Custom styling for weddings, corporate branding, and film crews'
];

const experienceMilestones = [
	{ label: '2010', detail: 'Started as a two-tuk airport crew for friends & family' },
	{ label: '2016', detail: 'Scaled to culinary convoys with resident storytellers' },
	{ label: '2024', detail: 'Awarded "Bespoke Ride Curator" at Island Travel Awards' }
];

const stats = [
	{ label: 'Happy riders', value: '25K+' },
	{ label: 'Cities covered', value: '18' },
	{ label: 'Avg. response', value: '12 min' },
	{ label: 'Fleet rating', value: '4.9/5' }
];

const curatedExperiences = [
	{
		title: 'Sunset Coastal Cruise',
		tag: 'Signature ride',
		description: 'Golden-hour storytelling tour with aerial photo add-ons, mocktails, and tide trackers.',
		duration: '2.5 hrs',
		cta: 'Reserve seats',
		to: '/packages'
	},
	{
		title: 'Chef’s Table Hopping',
		tag: 'Food trail',
		description: 'Progressive dinner through hidden kitchens, four live-fire stops, and curated drink pairings.',
		duration: '4 stops',
		cta: 'View menu',
		to: '/about'
	},
	{
		title: 'Studio-Ready TukTuks',
		tag: 'Production',
		description: 'Camera rigs, lighting mounts, wardrobe stylists, and rolling touch-up suites for shoots.',
		duration: 'By brief',
		cta: 'Book crew',
		to: '/contact'
	}
];

const OurDetailsSection = () => {
	return (
		<section className="our-details" id="experiences">
			<div className="our-details__overlay" aria-hidden="true" />
			<div className="container">
				<div className="row g-5 align-items-center">
					<div className="col-lg-6" data-reveal="animate-fade-in">
						<span className="our-details__badge">Trusted TukTuk curators</span>
						<h2 className="section-title display-5 fw-bold">Immersive rides guided by experience hosts</h2>
						<p className="section-lead lead">
							We are a family of drivers, storytellers, and fixers obsessed with meaningful movement.
							From airport pickups to multi-day festivals, every convoy blends comfort, culture, and concierge-level care.
						</p>

						<ul className="assurance-list">
							{assurancePoints.map((point) => (
								<li key={point}>{point}</li>
							))}
						</ul>

						<div className="experience-milestones">
							{experienceMilestones.map((milestone) => (
								<div className="milestone" key={milestone.label}>
									<strong>{milestone.label}</strong>
									<p>{milestone.detail}</p>
								</div>
							))}
						</div>

						<div className="our-details__actions">
							<a className="btn btn-primary" href="#booking">
								Book a TukTuk
							</a>
							<Link className="btn btn-outline" to="/about">
								Meet our crew
							</Link>
						</div>
					</div>

					<div className="col-lg-6" data-reveal="animate-fade-in-up">
						<div className="our-details__stats">
							{stats.map((stat) => (
								<article className="stat-card" key={stat.label}>
									<span className="stat-value">{stat.value}</span>
									<span className="stat-label">{stat.label}</span>
								</article>
							))}
						</div>

						<div className="experience-grid">
							{curatedExperiences.map((experience) => (
								<article className="experience-card" key={experience.title}>
									<div className="experience-card__body">
										<span className="experience-card__tag">{experience.tag}</span>
										<h3>{experience.title}</h3>
										<p>{experience.description}</p>
										<div className="experience-card__meta">
											<span>{experience.duration}</span>
										</div>
									</div>
									<Link className="experience-card__link" to={experience.to}>
										{experience.cta}
									</Link>
								</article>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default OurDetailsSection;
