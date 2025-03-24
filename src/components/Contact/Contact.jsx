import React, { useState } from 'react';
import { FaComments, FaTimes, FaEnvelope, FaSlack, FaMapMarkerAlt, FaComment } from 'react-icons/fa';
import './Contact.css';

const Contact = ({ handleClick }) => {
    return (
        <button 
            className="contact-button" 
            onClick={handleClick}
            type="button"
            aria-label="Contact Us"
        >
            <span className="chat-icon"><FaComment /></span>
            <span className="button-text">Contact Us</span>
        </button>
    );
};

const ContactModal = ({ showModal, setShowModal }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const location = {
        address: 'Suite 413, The Fusion, Olusegun Obasanjo Way, Wuye, Abuja, Nigeria',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.0354040030785!2d7.4472872!3d9.0751333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e75aa868f8497%3A0x5c99300ad4beef4e!2sThe%20Fusion%20Abuja!5e0!3m2!1sen!2sng!4v1635000000000!5m2!1sen!2sng'
    };

    const contactOptions = [
        {
            icon: <FaEnvelope />,
            title: 'Email Us',
            description: 'Send us an email anytime',
            action: () => window.location.href = 'mailto:info@saphiredynamicsolutions.com.ng'
        },
        {
            icon: <FaSlack />,
            title: 'Join our Slack',
            description: 'Connect with our community',
            action: () => window.open('your-slack-invite-link', '_blank')
        },
        {
            icon: <FaMapMarkerAlt />,
            title: 'Visit Us',
            description: location.address,
            action: () => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`, '_blank')
        }
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        setShowModal(false);
    };

    return (
        <>
            {showModal && (
                <div className="chat-modal-overlay">
                    <div className="chat-modal">
                        <button className="close-modal" onClick={() => setShowModal(false)}>
                            <FaTimes />
                        </button>

                        <h2 className="modal-title">Get in Touch</h2>
                        
                        <div className="contact-methods">
                            {contactOptions.map((option, index) => (
                                <div key={index} className="contact-method" onClick={option.action}>
                                    {option.icon}
                                    <h3>{option.title}</h3>
                                    <p>{option.description}</p>
                                </div>
                            ))}
                        </div>

                        <div className="contact-form">
                            <h3>Send us a message</h3>
                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <input
                                        type="text"
                                        placeholder="Your Name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <input
                                        type="email"
                                        placeholder="Your Email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <textarea
                                        placeholder="Your Message"
                                        value={formData.message}
                                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                                        required
                                        rows="4"
                                    />
                                </div>
                                <button type="submit" className="submit-button">
                                    Send Message
                                </button>
                            </form>
                        </div>

                        <div className="map-section">
                            <h3>Our Location</h3>
                            <div className="map-container">
                                <iframe
                                    src={location.mapUrl}
                                    width="100%"
                                    height="300"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Contact;
