import React from 'react';
import Button from '../Button/Button';
import monitorImage from '../../assets/one.svg';
import './HeroSection.css';

const HeroSection = () => {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (!element) return;

        const navbar = document.querySelector('.navbar');
        const banner = document.querySelector('.contact-banner');
        const offset = (navbar?.offsetHeight || 0) + (banner?.offsetHeight || 0) + 20;

        window.scrollTo({
            top: element.offsetTop - offset,
            behavior: 'smooth'
        });
    };

    return (
        <section className="hero-section">
            <div className="hero-container">
                <div className="hero-content">
                    <div className="hero-tagline">Unleash Your Custom Solutions</div>
                    <h1 className="hero-title">Empowering Businesses</h1>
                    <p className="hero-text">
                        At our software company, we specialize in crafting custom solutions that cater to the
                        unique needs of your business...
                    </p>
                    <div className="hero-buttons">
                        <Button 
                            variant="primary" 
                            className="hero-btn"
                            onClick={() => scrollToSection('intro')}
                        >
                            Get Started
                        </Button>
                        <Button 
                            variant="secondary" 
                            className="hero-btn"
                            onClick={() => scrollToSection('solutions')}
                        >
                            Learn More
                        </Button>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="device-display">
                        <div className="hexagon-container">
                            <div className="hexagon hexagon-1"></div>
                            <div className="hexagon hexagon-2"></div>
                            <div className="hexagon hexagon-3"></div>
                        </div>
                        <div className="devices">
                            <img src={monitorImage} alt="Monitor display" className="monitor-device" height={500} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;