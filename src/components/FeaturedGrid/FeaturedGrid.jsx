import React, { useEffect, useRef } from 'react';
import './FeaturedGrid.css';

const FeaturedGrid = () => {
    const gridRef = useRef(null);
    
    const content = {
        headline: {
            title: "Shaping Digital Futures",
            subtitle: "We build software solutions and cultivate technological advancement"
        },
        sections: {
            stats: {
                number: "500+",
                label: "Success Stories",
                description: "Combining trained professionals and successful project deliveries"
            },
            info: {
                text: "As a leading technology company, we offer expertise in diverse areas"
            },
            features: [
                "Custom Software Solutions",
                "Professional IT Training",
                "Corporate Tech Education",
                "Digital Transformation",
                "Cloud Solutions & DevOps",
                "Career Development Programs"
            ]
        }
    };

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        const elements = gridRef.current.querySelectorAll('.grid-item');
        elements.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <section id="features" className="featured-grid" ref={gridRef}>
            <div className="grid-container">
                <div className="grid-item headline">
                    <h2>{content.headline.title}</h2>
                    <p>{content.headline.subtitle}</p>
                    <div className="accent-line"></div>
                </div>

                <div className="grid-item large-text">
                    <p>{content.sections.info.text}</p>
                </div>

                <div className="grid-item stats">
                    <div className="stat">
                        <span className="stat-number">{content.sections.stats.number}</span>
                        <span className="stat-label">{content.sections.stats.label}</span>
                        <p>{content.sections.stats.description}</p>
                    </div>
                </div>

                <div className="grid-item image-box primary">
                    <div className="overlay"></div>
                </div>

                <div className="grid-item text-content">
                    <p>{content.sections.info.text}</p>
                </div>

                <div className="grid-item image-box secondary">
                    <div className="overlay"></div>
                </div>

                <div className="grid-item feature-list">
                    <ul>
                        {content.sections.features.map((feature, index) => (
                            <li key={index}>{feature}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default FeaturedGrid;
