import React, { useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { FaArrowLeft, FaCheck, FaIndustry, FaTools, FaListAlt } from 'react-icons/fa';
import './ServiceDetailsPage.css';

const ServiceDetailsPage = () => {
    const { serviceId } = useParams();
    const location = useLocation();
    const service = location.state?.serviceData;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!service) {
        return (
            <div className="service-not-found">
                <Link to="/" className="back-link">
                    <FaArrowLeft /> Back to Home
                </Link>
                <h2>Service not found</h2>
            </div>
        );
    }

    return (
        <div className="service-details-page">
            <Link to="/" className="back-link">
                <FaArrowLeft /> Back to Home
            </Link>

            <div className="service-content">
                <div className="service-header">
                    <h1>{service.title}</h1>
                    <p className="service-description">{service.fullDescription || service.description}</p>
                </div>

                <div className="service-image">
                    <img 
                        src={service.image} 
                        alt={service.title}
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'fallback-image.jpg'; // Add a fallback image
                        }}
                    />
                </div>

                {service.features && (
                    <section className="features-section">
                        <h2>Key Features</h2>
                        <div className="features-grid">
                            {service.features.map((feature, index) => (
                                <div key={index} className="feature-card">
                                    <FaCheck className="feature-icon" />
                                    <h3>{feature}</h3>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {service.technologies && (
                    <section className="tech-section">
                        <h2>Technologies We Use</h2>
                        <div className="tech-grid">
                            {service.technologies.map((tech, index) => (
                                <div key={index} className="tech-badge">
                                    {tech}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {service.industries && (
                    <section className="industries-section">
                        <h2><FaIndustry /> Industries We Serve</h2>
                        <div className="industries-grid">
                            {service.industries.map((industry, index) => (
                                <div key={index} className="industry-card">
                                    {industry}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {service.packages && (
                    <section className="packages-section">
                        <h2><FaListAlt /> Service Packages</h2>
                        <div className="packages-grid">
                            {Object.entries(service.packages).map(([key, package_]) => (
                                <div key={key} className="package-card">
                                    <h3>{package_.name}</h3>
                                    <ul>
                                        {package_.includes.map((item, index) => (
                                            <li key={index}>
                                                <FaCheck className="check-icon" /> {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {service.process && (
                    <section className="process-section">
                        <h2><FaTools /> Our Process</h2>
                        <div className="process-steps">
                            {service.process.map((step, index) => (
                                <div key={index} className="process-step">
                                    <div className="step-number">{index + 1}</div>
                                    <h3>{step}</h3>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <section className="cta-section">
                    <h2>Ready to Get Started?</h2>
                    <p>Let's discuss how we can help transform your business</p>
                    <button className="cta-button">Contact Us</button>
                </section>
            </div>
        </div>
    );
};

export default ServiceDetailsPage;
