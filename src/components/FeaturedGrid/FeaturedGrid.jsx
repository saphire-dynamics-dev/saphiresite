import React, { useEffect, useRef } from 'react';
import './FeaturedGrid.css';

const FeaturedGrid = () => {
    const gridRef = useRef(null);
    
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
                    <h2>Innovation Through Design</h2>
                    <div className="accent-line"></div>
                </div>

                <div className="grid-item large-text">
                    <p>Transforming ideas into exceptional digital experiences</p>
                </div>

                <div className="grid-item stats">
                    <div className="stat">
                        <span className="stat-number">98%</span>
                        <span className="stat-label">Client Satisfaction</span>
                    </div>
                </div>

                <div className="grid-item image-box primary">
                    <div className="overlay"></div>
                </div>

                <div className="grid-item text-content">
                    <p>Our approach combines innovative design thinking with cutting-edge technology to deliver solutions that exceed expectations.</p>
                </div>

                <div className="grid-item image-box secondary">
                    <div className="overlay"></div>
                </div>

                <div className="grid-item feature-list">
                    <ul>
                        <li>Responsive Design</li>
                        <li>Modern Architecture</li>
                        <li>Scalable Solutions</li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default FeaturedGrid;
