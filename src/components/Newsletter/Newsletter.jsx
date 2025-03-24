import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import './Newsletter.css';

const Newsletter = () => {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            setIsSubmitted(true);
            setTimeout(() => setIsSubmitted(false), 3000);
            setEmail('');
        }
    };

    return (
        <section className="newsletter-section">
            <div className="newsletter-shapes">
                <div className="shape left"></div>
                <div className="shape right"></div>
            </div>
            
            <div className="newsletter-content">
                <motion.div 
                    className="newsletter-text"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Stay Updated</h2>
                    <p>Subscribe to our newsletter for the latest tech insights and innovations.</p>
                </motion.div>

                <motion.form 
                    className="newsletter-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="input-group">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <motion.button
                            type="submit"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {isSubmitted ? <FaCheckCircle /> : <FaArrowRight />}
                        </motion.button>
                    </div>
                    <p className="privacy-note">We respect your privacy. Unsubscribe at any time.</p>
                </motion.form>
            </div>
        </section>
    );
};

export default Newsletter;
