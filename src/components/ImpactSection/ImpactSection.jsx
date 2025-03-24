import React from 'react';
import { motion } from 'framer-motion';
import './ImpactSection.css';

const ImpactSection = () => {
    const impacts = [
        {
            number: "500+",
            title: "Trained Professionals",
            emphasis: "Transform Lives", // Orange
            text: "Our IT training programs have equipped hundreds of individuals with industry-ready skills, transforming careers and lives."
        },
        {
            number: "50+",
            title: "Enterprise Solutions",
            emphasis: "Scale Higher", // Blue
            text: "From government agencies to private enterprises, we've delivered scalable solutions that drive efficiency and growth."
        }
    ];

    return (
        <section className="impact-section">
            <div className="impact-container">
                <motion.div 
                    className="impact-content"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2>Impact Through Innovation</h2>
                    <div className="impact-grid">
                        {impacts.map((impact, index) => (
                            <motion.div 
                                key={index}
                                className="impact-card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 * (index + 1) }}
                            >
                                <span className="impact-number">{impact.number}</span>
                                <h3>{impact.title}</h3>
                                <p className="emphasis" style={{ 
                                    color: index === 0 ? "rgba(233, 104, 5, 0.8)" : "#0066cc" 
                                }}>
                                    {impact.emphasis}
                                </p>
                                <p>{impact.text}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ImpactSection;
