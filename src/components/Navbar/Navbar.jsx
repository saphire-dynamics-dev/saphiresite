import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = ({ setShowChatModal }) => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30); // Height of contact banner
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (!element) {
            console.log(`Element with id "${id}" not found`); // For debugging
            return;
        }

        const navbar = document.querySelector('.navbar');
        const banner = document.querySelector('.contact-banner');
        const offset = (navbar?.offsetHeight || 0) + (banner?.offsetHeight || 0) + 20;

        window.scrollTo({
            top: element.offsetTop - offset,
            behavior: 'smooth'
        });
    };

    const handleContactClick = () => {
        setShowChatModal(true);
    };

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="nav-content">
                <div className="logo">SAPHIRE DYNAMIC SOLUTIONS</div>
                <div className="nav-links">
                    <button onClick={() => scrollToSection('solutions')}>Solutions</button>
                    <button onClick={() => scrollToSection('features')}>Features</button>
                    <button onClick={() => scrollToSection('intro')}>About</button>
                    <button onClick={() => scrollToSection('partners')}>Partners</button>
                    <button className="contact-btn" onClick={handleContactClick}>
                        Contact Us
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;