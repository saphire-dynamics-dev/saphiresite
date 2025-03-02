import React from 'react';
import { FaEnvelope, FaPhone } from 'react-icons/fa';
import './ContactBanner.css';

const ContactBanner = () => {
    return (
        <div className="contact-banner">
            <div className="banner-content">
                <div className="contact-info">
                    <a href="mailto:info@saphiredynamicsolutions.com.ng">
                        <FaEnvelope /> info@saphiredynamicsolutions.com.ng
                    </a>
                    <a href="tel:+2349032763432">
                        <FaPhone /> 090-327-63-432
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ContactBanner;
