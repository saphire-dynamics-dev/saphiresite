import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import './ServiceDetails.css';

const serviceData = {
  webdev: {
    title: 'Web Development',
    description: 'Custom web solutions built with modern technologies',
    image: '/images/webdev.jpg',
    features: [
      'Responsive Design',
      'Modern Frameworks',
      'SEO Optimization',
      'Performance Focus'
    ]
  },
  appdev: {
    title: 'App Development',
    description: 'Mobile applications for iOS and Android',
    image: '/images/appdev.jpg',
    features: [
      'Native Development',
      'Cross-platform Solutions',
      'User-centric Design',
      'App Store Optimization'
    ]
  },
  // Add other services...
};

const ServiceDetails = () => {
  const { serviceId } = useParams();
  const service = serviceData[serviceId];

  if (!service) return <div>Service not found</div>;

  return (
    <div className="service-details">
      <Link to="/" className="back-link">
        <FaArrowLeft /> Back to Home
      </Link>

      <div className="service-content">
        <h1>{service.title}</h1>
        <p className="service-description">{service.description}</p>
        
        <div className="service-image">
          <img src={service.image} alt={service.title} />
        </div>

        <div className="features-grid">
          {service.features.map((feature, index) => (
            <div key={index} className="feature-card">
              <h3>{feature}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;
