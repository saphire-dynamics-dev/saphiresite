import React, { useState, useEffect } from 'react';
import Button from '../Button/Button';
import './Navbar.css';

// Import the logo image
import logo from '../../assets/SD UPDATED.png';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
            <div className="navbar-container">
                <div className="navbar-logo">
                    <a href="/">
                        <img src={logo} alt="Apex Solutions" />
                    </a>
                </div>

                <div className="navbar-menu-toggle" onClick={toggleMobileMenu}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <ul className={`navbar-menu ${isMobileMenuOpen ? 'active' : ''}`}>
                    <li><a href="#" className="navbar-link">Home</a></li>
                    <li><a href="#" className="navbar-link">About</a></li>
                    <li><a href="#" className="navbar-link">Services</a></li>
                    <li><a href="#" className="navbar-link">Contact</a></li>

                    <div className={`navbar-cta ${isMobileMenuOpen ? 'active' : ''}`}>
                        <Button variant="primary" className="join-now-btn">Join Now</Button>
                    </div>
                </ul>


            </div>
        </nav>
    );
};

export default Navbar;