import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import heroBackground from '../../assets/saph1.jpg';
import './HeroSection.css';
import PartnerStrip from '../PartnerStrip/PartnerStrip';

const HeroSection = () => {
    return (
        <section className="hero-section">
            {/* <div className='blur-overlay'></div>     */}
            <div className="hero-background" style={{ backgroundImage: `url(${heroBackground})` }}>
                <div className="hero-overlay"></div>
                <div className="hexagon-overlay">
                    <div className="hexagon hex1"></div>
                    <div className="hexagon hex2"></div>
                    <div className="hexagon hex3"></div>
                    <div className="hexagon hex4"></div>
                    <div className="hexagon hex5"></div>
                </div>
            </div>
            <div className="hero-content">
                <h1 className="hero-title">Saphire Dynamic Solutions</h1>
                <p className="hero-description">
                    Transforming businesses through innovative technology solutions and 
                    strategic digital advancement
                </p>
                <Link to="/about" className="hero-button">About Us</Link>
            </div>
            <div className="partner-strip-container">
                <h4>Trusted by Industry Leaders</h4>
                <PartnerStrip />
            </div>

            <motion.div 
                className="scroll-indicator"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 0.6 }}
            >
                <div className="mouse">
                    <div className="wheel"></div>
                </div>
                <div className="scroll-text">Scroll to explore</div>
            </motion.div>
        </section>
    );
};

export default HeroSection;