import React from 'react';
import { motion } from 'framer-motion';
import './MissionSection.css';

const MissionSection = () => {
    const content = {
        title: "Digital Transformation",
        emphasis: "Empower Tomorrow", // Orange
        text: "We believe in the transformative power of technology.",
        blocks: [
            {
                title: "Innovation First",
                emphasis: "Lead Change", // Blue
                text: "Our solutions help businesses navigate the digital landscape."
            },
            {
                title: "Education Focus",
                emphasis: "Build Future", // Blue
                text: "Through our comprehensive IT training programs."
            }
        ]
    };

    return (
        <section className="mission-section">
            <div className="mission-container">
                <motion.div 
                    className="mission-headline"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2>Our Mission</h2>
                    <p className="headline-text">
                        To empower Africa's digital future through innovative technology solutions and comprehensive IT education.
                    </p>
                </motion.div>

                <div className="mission-details">
                    {content.blocks.map((block, index) => (
                        <motion.div 
                            key={index}
                            className="detail-block"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 * (index + 1) }}
                        >
                            <h3>{block.title}</h3>
                            <p className="emphasis" style={{ 
                                color: index === 0 ? "rgba(233, 104, 5, 0.8)" : "#0066cc" 
                            }}>
                                {block.emphasis}
                            </p>
                            <p>{block.text}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MissionSection;
