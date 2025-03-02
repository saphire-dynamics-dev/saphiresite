import React, { useState } from 'react';
import { FaComments, FaPaperPlane, FaTimes, FaQrcode } from 'react-icons/fa';
import './Contact.css';

const Contact = ({ showModal, setShowModal }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted:', formData);
        setShowModal(false);
    };

    return (
        <>
            <button 
                className="floating-chat-button"
                onClick={() => setShowModal(true)}
            >
                <FaComments />
                <span>Chat with us</span>
            </button>

            {showModal && (
                <div className="chat-modal-overlay">
                    <div className="chat-modal">
                        <button 
                            className="close-modal"
                            onClick={() => setShowModal(false)}
                        >
                            <FaTimes />
                        </button>

                        <h2 className="modal-title">Get in Touch</h2>
                        
                        <div className="contact-options">
                            <div className="contact-form">
                                <h3>Send us a message</h3>
                                <form onSubmit={handleSubmit}>
                                    <div className="form-group">
                                        <input
                                            type="text"
                                            placeholder="Your Name"
                                            value={formData.name}
                                            onChange={(e) => setFormData({
                                                ...formData,
                                                name: e.target.value
                                            })}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <input
                                            type="email"
                                            placeholder="Your Email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({
                                                ...formData,
                                                email: e.target.value
                                            })}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <textarea
                                            placeholder="Your Message"
                                            value={formData.message}
                                            onChange={(e) => setFormData({
                                                ...formData,
                                                message: e.target.value
                                            })}
                                            required
                                            rows="4"
                                        />
                                    </div>
                                    <button type="submit" className="submit-button">
                                        Send Message
                                        <FaPaperPlane />
                                    </button>
                                </form>
                            </div>

                            <div className="divider">
                                <span>OR</span>
                            </div>

                            <div className="qr-section">
                                <h3>Scan QR Code</h3>
                                <div className="qr-container">
                                    <FaQrcode className="placeholder-qr" />
                                    <p>Scan to chat with us directly</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Contact;
