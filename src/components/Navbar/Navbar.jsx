import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import servicesData from '../../data/services.json';
import Button from '../Button/Button';
import './Navbar.css';

// Import the logo image
import logo from '../../assets/SD UPDATED.png';
import two from '../../assets/laptop3.jpg';
import three from '../../assets/cloud1.jpg';
import four from '../../assets/app1.jpg';
import five from '../../assets/graphic1.jpg';
import six from '../../assets/marketing1.jpg';
import seven from '../../assets/training1.jpg';

const Navbar = ({ setShowChatModal }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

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

    const scrollToSection = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleContactClick = (e) => {
        e.preventDefault();
        setShowChatModal(true);
        if (isMobileMenuOpen) {
            setIsMobileMenuOpen(false);
        }
    };

    const handleSectionNavigation = (sectionId) => {
        if (location.pathname === '/') {
            // If already on homepage, just scroll
            scrollToSection(sectionId);
        } else {
            // If on another page, navigate to home first then scroll
            navigate('/', { state: { scrollTo: sectionId } });
        }
        setIsMobileMenuOpen(false);
    };

    // Listen for navigation state and scroll if needed
    useEffect(() => {
        if (location.pathname === '/' && location.state?.scrollTo) {
            setTimeout(() => {
                scrollToSection(location.state.scrollTo);
            }, 100); // Small delay to ensure DOM is ready
        }
    }, [location]);

    const imageMap = {
        'laptop3.jpg': two,
        'cloud1.jpg': three,
        'app1.jpg': four,
        'graphic1.jpg': five,
        'marketing1.jpg': six,
        'training1.jpg': seven
    };

    const homeLinks = [
        { id: 'principles', title: 'Our Principles' }, // Changed from 'solutions' to 'principles'
        { id: 'features', title: 'Features' },
        { id: 'intro', title: 'Our Services' },
        { id: 'vision', title: 'Our Vision' }
    ];

    const menuItems = [
        { path: '/', label: 'Home' },
        { path: '/about', label: 'About Us' },
        { path: '/portfolio', label: 'Portfolio' }
    ];

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="nav-content">
                <div className="navbar-logo">
                    <Link to="/">
                        {/* <img src={logo} alt="Apex Solutions" /> */}
                        <h3>SAPHIRE</h3>
                    </Link>
                </div>

                <div 
                    className={`navbar-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`} 
                    onClick={toggleMobileMenu}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <div className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
                    {/* Home Dropdown */}
                    <div className="nav-item dropdown">
                        <Link to="/" className="dropdown-trigger">Home</Link>
                        <div className="dropdown-menu">
                            {homeLinks.map((link) => (
                                <button
                                    key={link.id}
                                    onClick={() => handleSectionNavigation(link.id)}
                                    className="dropdown-item"
                                >
                                    <span className="service-title">{link.title}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* About Us Link */}
                    <Link to="/about" className="nav-link about">About Us</Link>

                    {/* Services Dropdown */}
                    <div className="nav-item dropdown">
                        <span className="dropdown-trigger">Services</span>
                        <div className="dropdown-menu">
                            {servicesData.services.map((service) => (
                                <Link
                                    key={service.id}
                                    to={`/services/${service.id}`}
                                    state={{ 
                                        serviceData: {
                                            ...service,
                                            image: imageMap[service.imagePath]
                                        }
                                    }}
                                    className="dropdown-item"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <span className="service-title">{service.title}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                    <Link to="/portfolio" onClick={() => setIsMobileMenuOpen(false)} className="nav-link">Portfolio</Link>
                    <button 
                        className="contact-btn" 
                        onClick={handleContactClick}
                        type="button"
                    >
                        Contact Us
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;