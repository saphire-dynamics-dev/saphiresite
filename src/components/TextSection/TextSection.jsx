import React from 'react';
import { motion } from 'framer-motion';
import './TextSection.css';

const TextSection = () => {
    return (
        <section className="text-section">
            <motion.div 
                className="text-container"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <div className="text-block main">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        Where Innovation Meets Excellence
                    </motion.h2>
                </div>

                <div className="text-grid">
                    <motion.div 
                        className="text-block left"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <p>Industry-leading software development and professional IT training, empowering businesses and individuals.</p>
                    </motion.div>

                    <motion.div 
                        className="text-block right"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 }}
                    >
                        <p>Transforming ideas into impactful digital solutions while nurturing tech talent across Nigeria.</p>
                    </motion.div>

                    <motion.div 
                        className="text-block center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                    >
                        <p className="emphasis">Building the future of technology, one solution at a time.</p>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default TextSection;
