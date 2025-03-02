import React, { useState, useEffect } from 'react';
import './Testimonials.css';
import { FaQuoteLeft } from 'react-icons/fa';

const Testimonials = () => {
    const testimonials = [
        {
            id: 1,
            text: "Saphire Dynamic Solutions transformed our business with their innovative web solutions. Their expertise and dedication to quality is unmatched.",
            author: "John Doe",
            position: "CEO, TechCorp"
        },
        {
            id: 2,
            text: "The team's attention to detail and technical expertise helped us achieve our digital transformation goals ahead of schedule.",
            author: "Sarah Johnson",
            position: "CTO, Innovation Labs"
        },
        {
            id: 3,
            text: "Outstanding service and exceptional results. Their mobile app development skills have given us a competitive edge in the market.",
            author: "Michael Chen",
            position: "Founder, StartUp X"
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex(prev => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [testimonials.length]);

    return (
        <section className="testimonials-section fade-in-section">
            <div className="testimonials-container">
                <h2>What Our Clients Say</h2>
                <div className="testimonials-carousel">
                    {testimonials.map((testimonial, index) => (
                        <div 
                            key={testimonial.id}
                            className={`testimonial ${index === currentIndex ? 'active' : ''}`}
                        >
                            <FaQuoteLeft className="quote-icon" />
                            <p className="testimonial-text">{testimonial.text}</p>
                            <div className="testimonial-author">
                                <h4>{testimonial.author}</h4>
                                <p>{testimonial.position}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="testimonial-dots">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            className={`dot ${index === currentIndex ? 'active' : ''}`}
                            onClick={() => setCurrentIndex(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
