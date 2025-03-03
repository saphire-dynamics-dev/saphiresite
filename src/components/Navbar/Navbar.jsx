import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

const Navbar = ({ setShowChatModal }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30); // Height of contact banner
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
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
        
        // Close menu after clicking
        setIsMenuOpen(false);
    };

    const handleContactClick = () => {
        setShowChatModal(true);
        setIsMenuOpen(false); // Close menu when opening chat
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="nav-content">
                <div className="logo">
                    {isMobile ? "SAPHIRE" : "SAPHIRE DYNAMIC SOLUTIONS"}
                </div>
                <button className="mobile-menu-btn" onClick={toggleMenu}>
                    {isMenuOpen ? <FaTimes /> : <FaBars />}
                </button>
                <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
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