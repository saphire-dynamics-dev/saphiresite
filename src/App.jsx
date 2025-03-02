// src/App.jsx
import React, { useState } from 'react';
import { useIntersectionObserver } from './hooks/useIntersectionObserver';
import ContactBanner from './components/ContactBanner/ContactBanner';
import HomePage from './pages/HomePage/HomePage';
import './styles/global.css';

const App = () => {
    const [showChatModal, setShowChatModal] = useState(false);
    useIntersectionObserver();
    
    return (
        <>
            <ContactBanner />
            <HomePage showChatModal={showChatModal} setShowChatModal={setShowChatModal} />
        </>
    );
};

export default App;