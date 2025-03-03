import React, { useState, useEffect } from 'react';
import './AboutUsPage.css';
import two from '../../assets/solutions1.jpg'
import three from '../../assets/laptop5.jpg'

const AboutUsPage = () => {
    return (
        <section id="about" className="about-section">
            <div className="about-container">
                {/* Left Side Content */}
                <div className="about-content">
                    {/* <div className="about-subtitle">About Us</div> */}

                    <h1 className="about-title">
                        Discover Our <br />
                        Principles
                    </h1>

                    <p className="about-description">
                        At our software company, we pride ourselves on our ability to
                        deliver custom solutions that address the specific challenges
                        faced by businesses of all sizes.
                    </p>

                    <button className="explore-button">
                        Explore Solutions
                    </button>
                </div>

                {/* Right Side Image */}
                <div className="about-image-container">
                    <div className="image-wrapper">
                        <img
                            src={two}
                            alt="Laptop with interface"
                            className="laptop-image"
                        />

                        {/* Floating Elements */}
                        <div className="floating-element mic-icon">
                            <div className="icon-content">🎙️</div>
                        </div>

                        <div className="floating-element d-icon">
                            <div className="icon-content">D</div>
                        </div>

                        <div className="floating-element c-icon">
                            <div className="icon-content">C</div>
                        </div>

                        <div className="floating-element r-icon">
                            <div className="icon-content">R</div>
                        </div>

                        <div className="floating-element g-icon">
                            <div className="icon-content">G</div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Auto-scrolling Carousel */}
            
        </section>
    );
};

export default AboutUsPage;