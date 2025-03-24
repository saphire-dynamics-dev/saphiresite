import React from 'react';
import { motion } from 'framer-motion';
import './AboutUsPage.css';

const AboutUsPage = () => {
    const principles = [
        {
            title: "Innovation",
            description: "Pushing the boundaries of what's possible through cutting-edge technology solutions.",
            emphasis: "Think different",
            color: "rgba(233, 104, 5, 0.8)" // Orange color
        },
        {
            title: "Excellence",
            description: "Crafting solutions with uncompromising attention to detail and quality.",
            emphasis: "Perfectly crafted",
            color: "#0066cc" // Saphire blue
        },
        {
            title: "Simplicity",
            description: "Making complex technology beautifully simple and accessible.",
            emphasis: "Simply powerful",
            color: "#0066cc" // Saphire blue
        }
    ];

    return (
        <section className="apple-principles" id="principles">
            <motion.div 
                className="principles-header"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h2>Our Principles</h2>
                <p>The foundation of everything we do</p>
            </motion.div>

            <div className="principles-container">
                {principles.map((principle, index) => (
                    <motion.div
                        key={index}
                        className="principle-item"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: index * 0.2 }}
                    >
                        <h3>{principle.title}</h3>
                        <p 
                            className="principle-emphasis"
                            style={{ color: principle.color }}
                        >
                            {principle.emphasis}
                        </p>
                        <p className="principle-description">{principle.description}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default AboutUsPage;