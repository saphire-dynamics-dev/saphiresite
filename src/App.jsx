// src/App.jsx
import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useIntersectionObserver } from './hooks/useIntersectionObserver';
import ContactBanner from './components/ContactBanner/ContactBanner';
import HomePage from './pages/HomePage/HomePage';
import ServiceDetailsPage from './pages/ServiceDetailsPage/ServiceDetailsPage';
import './styles/global.css';

const App = () => {
    const [showChatModal, setShowChatModal] = useState(false);
    useIntersectionObserver();
    
    return (
        <BrowserRouter>
            <div className="app">
                <ContactBanner />
                <Routes>
                    <Route 
                        path="/" 
                        element={<HomePage showChatModal={showChatModal} setShowChatModal={setShowChatModal} />} 
                    />
                    <Route 
                        path="/services/:serviceId" 
                        element={<ServiceDetailsPage />} 
                    />
                </Routes>
            </div>
        </BrowserRouter>
    );
};

export default App;