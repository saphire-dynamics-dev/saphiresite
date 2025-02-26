// src/components/HeroSection/HeroSection.jsx
import React, { useState, useEffect } from 'react';
import Button from '../Button/Button';
import './HeroSection.css';
import two from '../../assets/laptop3.jpg'
import three from '../../assets/laptop5.jpg'
// Import device images
import monitorImage from '../../assets/one.svg';
// import laptopImage from '/assets/images/laptop.png';

const HeroSection = () => {
    // For the carousel with text overlays
    const carouselItems = [
        { 
            id: 1, 
            src: two, 
            alt: "Laptop model 3",
            title: "Premium Design",
            description: "Experience cutting-edge technology with sleek aesthetics"
        },
        { 
            id: 2, 
            src: three, 
            alt: "Laptop model 5",
            title: "Unmatched Performance",
            description: "Powerful hardware for all your professional needs"
        },
        { 
            id: 3, 
            src: two, 
            alt: "Laptop model 3 again",
            title: "Smart Solutions",
            description: "Intelligent features that adapt to your workflow"
        },
        { 
            id: 4, 
            src: three, 
            alt: "Laptop model 5 again",
            title: "Built to Last",
            description: "Durable construction with premium materials"
        },
        { 
            id: 5, 
            src: two, 
            alt: "Another laptop",
            title: "Next Generation",
            description: "Tomorrow's technology available today"
        },
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [textVisible, setTextVisible] = useState(true);

    // Handle text fade out and in when changing slides
    useEffect(() => {
        const textTimer = setTimeout(() => {
            setTextVisible(true);
        }, 500); // Start fade in after 500ms (halfway through the slide transition)
        
        return () => clearTimeout(textTimer);
    }, [currentIndex]);

    // Auto-scroll effect
    useEffect(() => {
        const interval = setInterval(() => {
            setTextVisible(false); // Start fade out
            
            // Change slide after text has started fading out
            setTimeout(() => {
                setCurrentIndex(prevIndex =>
                    prevIndex === carouselItems.length - 1 ? 0 : prevIndex + 1
                );
            }, 300);
            
        }, 5000); // Change image every 5 seconds (increased to allow for text fade)

        return () => clearInterval(interval);
    }, [carouselItems.length]);

    const goToSlide = (index) => {
        if (index !== currentIndex) {
            setTextVisible(false);
            setTimeout(() => {
                setCurrentIndex(index);
            }, 300);
        }
    };

    return (
        <>
            <div className="carousel-container">
                {/* Stationary blur overlay that stays in place */}
                <div className="stationary-blur-overlay"></div>
                
                <div className="carousel-wrapper">
                    <div
                        className="carousel-track"
                        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                    >
                        {carouselItems.map((item) => (
                            <div className="carousel-slide" key={item.id}>
                                <img
                                    src={item.src}
                                    alt={item.alt}
                                    className="carousel-image"
                                />
                            </div>
                        ))}
                    </div>
                    
                    {/* Text overlay positioned above the slides but below the stationary blur */}
                    <div className="carousel-text-wrapper">
                        {carouselItems.map((item, index) => (
                            <div 
                                key={item.id}
                                className={`carousel-text-content ${index === currentIndex ? 'visible' : ''}`}
                                style={{ display: index === currentIndex ? 'block' : 'none' }}
                            >
                                <h2>{item.title}</h2>
                                <p>{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="carousel-dots">
                    {carouselItems.map((_, index) => (
                        <button
                            key={index}
                            className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
                            onClick={() => goToSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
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
                            <Button variant="primary" className="hero-btn">Get Started</Button>
                            <Button variant="secondary" className="hero-btn">Learn More</Button>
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
                                {/* <img src={laptopImage} alt="Laptop display" className="laptop-device" /> */}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default HeroSection;