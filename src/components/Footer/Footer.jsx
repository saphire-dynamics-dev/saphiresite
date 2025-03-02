import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            const navbar = document.querySelector('.navbar');
            const banner = document.querySelector('.contact-banner');
            const offset = (navbar?.offsetHeight || 0) + (banner?.offsetHeight || 0);
            
            const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h3>Contact Us</h3>
                    <p>Saphire Dynamic Solutions</p>
                    <p>Email: info@saphiredynamicsolutions.com.ng</p>
                    <p>Phone: 090-327-63-432</p>
                </div>

                <div className="footer-section">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><button onClick={() => scrollToSection('intro')}>About Us</button></li>
                        <li><button onClick={() => scrollToSection('solutions')}>Solutions</button></li>
                        <li><button onClick={() => scrollToSection('features')}>Features</button></li>
                        <li><button onClick={() => scrollToSection('partners')}>Partners</button></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>Follow Us</h3>
                    <div className="social-links">
                        <a href="#" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
                        <a href="#" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
                        <a href="#" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
                        <a href="#" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Saphire Dynamic Solutions. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
