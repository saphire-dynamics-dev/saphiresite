import React from 'react';
import { motion } from 'framer-motion';
import './VisionSection.css';

const VisionSection = () => {
    const content = {
        main: {
            title: "Innovate. Create. Transform.",
            subtitle: "Where technical excellence meets intuitive design"
        },
        columns: [
            {
                title: "Digital Excellence",
                text: "Like Apple, we believe in crafting solutions that seamlessly blend innovation with simplicity.",
                emphasis: "Transform Tomorrow", // Orange
                color: "rgba(233, 104, 5, 0.8)"
            },
            {
                title: "Enterprise Scale",
                text: "Building scalable solutions that grow with your business.",
                emphasis: "Scale Beyond", // Blue
                color: "#0066cc"
            },
            // {
            //     title: "Future Focus",
            //     text: "Constantly evolving, embracing new technologies and methodologies.",
            //     emphasis: "Lead Forward", // Blue
            //     color: "#0066cc"
            // }
        ],
        bottom: {
            highlight: "500+ Trained Professionals • 50+ Enterprise Solutions • 95% Client Satisfaction",
            text: "Empowering businesses and individuals across Nigeria through technology and education."
        }
    };

    return (
        <section className="vision-wrapper" id="vision"> {/* Added id for scrolling */}
            <motion.div 
                className="vision-content"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <motion.div 
                    className="vision-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h2>{content.main.title}</h2>
                    <p>{content.main.subtitle}</p>
                </motion.div>

                <div className="vision-columns">
                    {content.columns.map((column, index) => (
                        <motion.div 
                            key={index}
                            className="vision-column"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 + (index * 0.2) }}
                        >
                            <h3>{column.title}</h3>
                            <p className="emphasis" style={{ color: column.color }}>
                                {column.emphasis}
                            </p>
                            <p>{column.text}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div 
                    className="vision-footer"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                >
                    <p className="stats">{content.bottom.highlight}</p>
                    <p className="footnote">{content.bottom.text}</p>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default VisionSection;
