import React from 'react';
import { motion } from 'framer-motion';
import './ValuesSection.css';

const ValuesSection = () => {
    const values = [
        {
            title: "Innovation",
            emphasis: "Push Boundaries", // Orange
            text: "We push boundaries, embrace new technologies, and constantly seek better solutions. Our innovative approach ensures we stay ahead of the digital curve."
        },
        {
            title: "Excellence",
            emphasis: "Deliver Quality", // Blue
            text: "Like Apple, we believe in the relentless pursuit of excellence. Every line of code, every design element, and every training session reflects this commitment."
        },
        {
            title: "Impact",
            emphasis: "Create Change", // Blue
            text: "Beyond business metrics, we measure success by the meaningful impact we create - in businesses, careers, and the broader tech ecosystem in Nigeria."
        }
    ];

    return (
        <section className="values-section">
            <div className="values-container">
                <motion.h2 
                    className="values-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    Our Core Values
                </motion.h2>

                <div className="values-grid">
                    {values.map((value, index) => (
                        <motion.div 
                            key={index}
                            className="value-block"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 * (index + 1) }}
                        >
                            <h3>{value.title}</h3>
                            <p className="emphasis" style={{ 
                                color: index === 0 ? "rgba(233, 104, 5, 0.8)" : "#0066cc" 
                            }}>
                                {value.emphasis}
                            </p>
                            <p>{value.text}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ValuesSection;
