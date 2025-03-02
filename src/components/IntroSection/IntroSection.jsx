import React from 'react';
import { FaCode, FaMobile, FaCloud, FaPalette, FaBullhorn, FaGraduationCap } from 'react-icons/fa';
import two from '../../assets/laptop3.jpg';
import three from '../../assets/cloud1.jpg';
import four from '../../assets/app1.jpg';
import five from '../../assets/graphic1.jpg';
import six from '../../assets/marketing1.jpg';
import seven from '../../assets/training1.jpg';
import './IntroSection.css';

const IntroSection = () => {
    const services = [
        { icon: <FaCode />, title: 'Web Development', image: two },
        { icon: <FaMobile />, title: 'App Development', image: four },
        { icon: <FaCloud />, title: 'Cloud Solutions', image: three },
        { icon: <FaPalette />, title: 'Graphics Design', image: five },
        { icon: <FaBullhorn />, title: 'Digital Marketing', image: six },
        { icon: <FaGraduationCap />, title: 'IT Training', image: seven },
    ];

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (!element) return;
        
        const offset = 100;
        window.scrollTo({
            top: element.offsetTop - offset,
            behavior: 'smooth'
        });
    };

    return (
        <section id="intro" className="intro-section fade-in-section">
            <div className="intro-header">
                <h2>About Us</h2>
                <h3>What We Do</h3>
                <p className="intro-description">
                    Saphire Dynamic Solutions Limited is an Information and Communication 
                    Technology company delivering cutting-edge digital solutions.
                </p>
            </div>

            <div className="masonry-grid">
                {services.map((service, index) => (
                    <div 
                        key={index} 
                        className={`masonry-item ${index % 3 === 0 ? 'large' : 'small'}`}
                    >
                        <div className="service-card">
                            <div className="image-wrapper">
                                <img src={service.image} alt={service.title} />
                                <div className="overlay">
                                    <span className="service-icon">{service.icon}</span>
                                </div>
                            </div>
                            <div className="service-content">
                                <h4>{service.title}</h4>
                                <div className="service-tags">
                                    <span className="tag">Professional</span>
                                    <span className="tag">Expert</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="intro-footer">
                <p>
                    Whether you're a startup, small business, or enterprise, we have 
                    the expertise and resources to take your digital presence to the next level.
                </p>
                <button 
                    className="explore-btn"
                    onClick={() => scrollToSection('solutions')}
                >
                    Explore Solutions
                </button>
            </div>
        </section>
    );
};

export default IntroSection;
