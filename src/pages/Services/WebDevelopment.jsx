import React from 'react';
import { Link } from 'react-router-dom';
import './Services.css';

const WebDevelopment = () => {
    return (
        <div className="service-page">
            <Link to="/" className="back-button">← Back to Home</Link>
            <div className="service-content">
                <h1>Web Development Services</h1>
                <div className="service-grid">
                    <div className="service-image">
                        <img src="/placeholder-web.jpg" alt="Web Development" />
                    </div>
                    <div className="service-details">
                        <h2>Custom Solutions</h2>
                        <p>We create tailored web applications that meet your specific business needs.</p>
                        {/* Add more content */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WebDevelopment;
