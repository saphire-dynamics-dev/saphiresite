import React from 'react';
import { motion } from 'framer-motion';
import './InfoSection.css';

const InfoSection = () => {
    const content = {
        intro: {
            title: "Digital Excellence",
            text: "Empowering businesses through innovative technology solutions since 2018."
        },
        blocks: [
            {
                title: "Our Approach",
                text: "We combine cutting-edge technology with design thinking to create solutions that not only work flawlessly but feel intuitive and natural to use.",
                position: "left"
            },
            {
                title: "Industry Impact",
                text: "From startups to enterprises, we've helped transform businesses across Nigeria through digital innovation and technical excellence.",
                position: "right"
            },
            {
                title: "Future Focus",
                text: "We're constantly evolving, embracing new technologies and methodologies to stay ahead of the digital curve.",
                position: "center"
            }
        ]
    };

    return (
        <section className="info-section">
            <div className="info-container">
                <motion.div 
                    className="info-intro"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>{content.intro.title}</h2>
                    <p>{content.intro.text}</p>
                </motion.div>

                <div className="info-grid">
                    {content.blocks.map((block, index) => (
                        <motion.div
                            key={index}
                            className={`info-block ${block.position}`}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                        >
                            <h3>{block.title}</h3>
                            <p>{block.text}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InfoSection;
