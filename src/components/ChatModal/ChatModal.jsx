import React from 'react';
import { motion } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import './ChatModal.css';

const ChatModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <motion.div 
            className="chat-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <motion.div 
                className="chat-modal"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
            >
                <button className="close-button" onClick={onClose}>
                    <FaTimes />
                </button>
                <h2>Contact Us</h2>
                <p>Get in touch with us through any of these channels:</p>
                <div className="contact-options">
                    <a href="mailto:info@saphiredynamic.com" className="contact-option">
                        Email: info@saphiredynamicsolutions.com.ng
                    </a>
                    <a href="tel:+2348069595959" className="contact-option">
                        Phone: +234 90 3276 3432
                    </a>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default ChatModal;
