import React, { useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { FaArrowLeft, FaCheck, FaIndustry, FaTools, FaListAlt } from 'react-icons/fa';
import './ServiceDetailsPage.css';
// Import new images
import web from '../../assets/web1.jpg';
import cloud from '../../assets/cloud2.jpg';
import app from '../../assets/app2.jpg';
import graphics from '../../assets/graphics2.jpg';
import marketing from '../../assets/digital-marketing-1.jpg';
import training from '../../assets/training 2.jpg';
import eight from '../../assetsPortfolio/4.jpeg';

const ServiceDetailsPage = () => {
    const { serviceId } = useParams();
    const location = useLocation();
    const service = location.state?.serviceData;

    // Image mapping object
    const imageMap = {
        'laptop3.jpg': web,
        'cloud1.jpg': cloud,
        'app1.jpg': app,
        'graphic1.jpg': graphics,
        'marketing1.jpg': marketing,
        'training1.jpg': eight
    };

    // Update image path if serviceData exists
    if (service) {
        service.image = imageMap[service.imagePath];
    }

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const processSteps = [
        {
            number: '01',
            title: 'Discovery',
            description: 'Initial consultation to understand your needs'
        },
        {
            number: '02',
            title: 'Planning',
            description: 'Detailed project scope and timeline development'
        },
        {
            number: '03',
            title: 'Implementation',
            description: 'Executing the solution with regular updates'
        },
        {
            number: '04',
            title: 'Review',
            description: 'Quality assurance and feedback integration'
        }
    ];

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

                <section className="process-section">
                    <div className="process-container">
                        <h2>Our Process</h2>
                        <div className="process-steps">
                            {processSteps.map((step, index) => (
                                <div key={index} className="process-step">
                                    <span className="step-number">{step.number}</span>
                                    <h3 className="step-title">{step.title}</h3>
                                    <p className="step-description">{step.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="cta-section">
                    <h2>Ready to Get Started?</h2>
                    <p>Contact us now and let's discuss how we can help transform your business  :)</p>
                </section>
            </div>
        </div>
    );
};

export default ServiceDetailsPage;
