import React from 'react';
import { Link } from 'react-router-dom';
import { FaCode, FaMobile, FaCloud, FaPalette, FaBullhorn, FaGraduationCap } from 'react-icons/fa';
import servicesData from '../../data/services.json';
import two from '../../assets/web1.jpg';
import three from '../../assets/cloud2.jpg';
import four from '../../assets/app2.jpg';
import five from '../../assets/graphics2.jpg';
import six from '../../assets/digital-marketing-1.jpg';
import seven from '../../assets/training 2.jpg';
import eight from '../../assetsPortfolio/4.jpeg';
import './IntroSection.css';

const IntroSection = () => {
    const iconMap = {
        'web-development': <FaCode />,
        'app-development': <FaMobile />,
        'cloud': <FaCloud />,
        'graphics': <FaPalette />,
        'marketing': <FaBullhorn />,
        'training': <FaGraduationCap />
    };

    const imageMap = {
        'laptop3.jpg': two,
        'cloud1.jpg': three,
        'app1.jpg': four,
        'graphic1.jpg': five,
        'marketing1.jpg': six,
        'training1.jpg': eight
    };

    const services = servicesData.services.map(service => ({
        ...service,
        image: imageMap[service.imagePath]
    }));

    return (
        <section id="intro" className="intro-section fade-in-section">
            <div className="intro-header">
                {/* <h2>About Us</h2> */}
                <h3>What We Do</h3>
                <p className="intro-description">
                    Saphire Dynamic Solutions Limited is an Information and Communication 
                    Technology company delivering cutting-edge digital services.
                </p>
            </div>

            <div className="masonry-grid">
                {services.map((service, index) => (
                    <Link
                        key={service.id}
                        to={`/services/${service.id}`}
                        state={{ serviceData: service }}
                        className={`masonry-item ${index % 3 === 0 ? 'large' : 'small'}`}
                        style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                        <div className="service-card">
                            <div className="image-wrapper">
                                <img 
                                    src={service.image} 
                                    alt={service.title}
                                    loading="lazy"
                                />
                                <div className="overlay">
                                    <div className="overlay-content">
                                        <div className="service-icon">{iconMap[service.id]}</div>
                                        <span className="view-text">Click to view</span>
                                    </div>
                                </div>
                            </div>
                            <div className="service-content">
                                <h4>{service.title}</h4>
                                <div className="service-tags">
                                    {service.tags.map((tag, i) => (
                                        <span key={i} className="tag">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="intro-footer">
                <p>
                    Whether you're a startup, small business, or enterprise, we have 
                    the expertise and resources to take your business to the next level.
                </p>
                <button 
                    className="explore-btn"
                    onClick={() => scrollToSection('solutions')}
                >
                    Explore Solutions
                </button>
            </div>
        </section>
    );
};

export default IntroSection;
