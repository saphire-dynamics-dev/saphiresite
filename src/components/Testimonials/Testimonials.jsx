import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaQuoteRight, FaStar } from 'react-icons/fa';
import './Testimonials.css';

const Testimonials = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const testimonials = [
        {
            content: "Working with Saphire Dynamic Solutions was a game-changer for our business. Their technical expertise and innovative solutions exceeded our expectations.",
            author: "Sarah Johnson",
            role: "CTO, TechCorp",
            rating: 5
        },
        {
            content: "Exceptional service and cutting-edge solutions. They helped us achieve our digital transformation goals ahead of schedule.",
            author: "Michael Chen",
            role: "CEO, InnovateX",
            rating: 5
        },
        {
            content: "Their team's dedication to excellence and attention to detail made all the difference in our project's success.",
            author: "Emma Thompson",
            role: "Director, FutureScale",
            rating: 5
        }
    ];

    return (
        <section className="testimonials-simple">
            <div className="testimonials-content">
                <h2>Client Testimonials</h2>
                <p className="subtitle">What our clients say about us</p>

                <div className="testimonials-grid">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            className={`testimonial-card ${index === activeIndex ? 'active' : ''}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            onClick={() => setActiveIndex(index)}
                        >
                            <FaQuoteRight className="quote-icon" />
                            <p>{testimonial.content}</p>
                            
                            <div className="testimonial-footer">
                                <div className="author-details">
                                    <h4>{testimonial.author}</h4>
                                    <p>{testimonial.role}</p>
                                </div>
                                <div className="rating">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <FaStar key={i} />
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
