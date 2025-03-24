import React from 'react';
import { motion } from 'framer-motion';
import './PortfolioPage.css';

// Import portfolio images
import portfolio1 from '../../assetsPortfolio/1.jpeg';
import portfolio2 from '../../assetsPortfolio/2.jpeg';
import portfolio3 from '../../assetsPortfolio/3.jpeg';
import portfolio4 from '../../assetsPortfolio/4.jpeg';
import portfolio5 from '../../assetsPortfolio/5.jpeg';
import portfolio6 from '../../assetsPortfolio/6.jpeg';
import portfolio7 from '../../assetsPortfolio/7.jpeg';
import portfolio8 from '../../assetsPortfolio/8.jpeg';
import portfolio9 from '../../assetsPortfolio/9.jpeg';

const PortfolioPage = () => {
    const portfolioItems = [
        {
            image: portfolio1,
            title: "Training Program",
            category: "IT Education",
        },
        {
            image: portfolio2,
            title: "Training Program",
            category: "IT Education",
        },
        {
            image: portfolio3,
            title: "Training Program",
            category: "IT Education",
        },
        {
            image: portfolio4,
            title: "Training Program",
            category: "IT Education",
        },
        {
            image: portfolio5,
            title: "Training Program",
            category: "IT Education",
        },
        {
            image: portfolio6,
            title: "Training Program",
            category: "IT Education",
        },
        {
            image: portfolio7,
            title: "Training Program",
            category: "IT Education",
        },
        {
            image: portfolio8,
            title: "Training Program",
            category: "IT Education",
        },
        {
            image: portfolio9,
            title: "Training Program",
            category: "IT Education",
        },
    ];

    return (
        <div className="portfolio-page">
            <motion.div 
                className="portfolio-header"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1>Our Portfolio</h1>
                <p>Showcasing our best work and successful projects</p>
            </motion.div>

            <div className="portfolio-grid">
                {portfolioItems.map((item, index) => (
                    <motion.div
                        key={index}
                        className="portfolio-item"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <div className="portfolio-image">
                            <img src={item.image} alt={item.title} loading="lazy" />
                            <div className="portfolio-overlay">
                                <h3>{item.title}</h3>
                                <p>{item.category}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default PortfolioPage;
