import React, { useState, useEffect } from 'react';
import ImageStrip from '../ImageStrip/ImageStrip';
import './Showcase.css';
import two from '../../assets/laptop3.jpg';
import three from '../../assets/laptop5.jpg';
import eight from '../../assets/cloud1.jpg';
import four from '../../assets/app1.jpg';
import five from '../../assets/graphic1.jpg';
import six from '../../assets/marketing1.jpg';
import seven from '../../assets/training1.jpg';

const Showcase = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [textVisible, setTextVisible] = useState(true);

    const carouselItems = [
        { 
            id: 1, 
            src: two, 
            alt: "Modern software development",
            title: "Innovative Solutions",
            description: "Transforming businesses with cutting-edge software development and digital transformation"
        },
        { 
            id: 2, 
            src: three, 
            alt: "Cloud infrastructure",
            title: "Cloud Excellence",
            description: "Scalable cloud solutions that grow with your business needs"
        },
        { 
            id: 3, 
            src: four, 
            alt: "Mobile development",
            title: "Mobile-First Development",
            description: "Creating seamless experiences across all devices with responsive design"
        },
        { 
            id: 4, 
            src: six, 
            alt: "Digital marketing",
            title: "Digital Marketing",
            description: "Strategic digital marketing solutions to enhance your online presence"
        },
        { 
            id: 5, 
            src: seven, 
            alt: "IT Training",
            title: "Expert IT Training",
            description: "Empowering your team with comprehensive technology education"
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setTextVisible(false);
            setTimeout(() => {
                setCurrentIndex(prev => 
                    prev === carouselItems.length - 1 ? 0 : prev + 1
                );
            }, 300);
        }, 5000);

        return () => clearInterval(interval);
    }, [carouselItems.length]);

    useEffect(() => {
        const textTimer = setTimeout(() => {
            setTextVisible(true);
        }, 500);
        return () => clearTimeout(textTimer);
    }, [currentIndex]);

    return (
        <section className="showcase-section">
            <div className="carousel-container">
                <div className="stationary-blur-overlay"></div>
                <div className="carousel-wrapper">
                    <div
                        className="carousel-track"
                        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                    >
                        {carouselItems.map((item) => (
                            <div className="carousel-slide" key={item.id}>
                                <img src={item.src} alt={item.alt} />
                            </div>
                        ))}
                    </div>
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
            </div>
            {/* <ImageStrip /> */}
        </section>
    );
};

export default Showcase;
