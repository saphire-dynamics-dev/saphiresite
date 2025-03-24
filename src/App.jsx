// src/App.jsx
import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useIntersectionObserver } from './hooks/useIntersectionObserver';
import ContactBanner from './components/ContactBanner/ContactBanner';
import HomePage from './pages/HomePage/HomePage';
import ServiceDetailsPage from './pages/ServiceDetailsPage/ServiceDetailsPage';
import PortfolioPage from './pages/Portfolio/PortfolioPage';
import AboutUsPage from './pages/AboutUs/AboutUsPage';
import Navbar from './components/Navbar/Navbar';
import Contact from './components/Contact/Contact';
import './styles/global.css';

const App = () => {
    const [showChatModal, setShowChatModal] = useState(false);
    useIntersectionObserver();
    
    return (
        <BrowserRouter>
            <div className="app">
                <ContactBanner />
                <Navbar setShowChatModal={setShowChatModal} />
                <Routes>
                    <Route path="/" element={<HomePage showChatModal={showChatModal} setShowChatModal={setShowChatModal} />} />
                    <Route path="/about" element={<AboutUsPage />} />
                    <Route path="/services/:serviceId" element={<ServiceDetailsPage />} />
                    <Route path="/portfolio" element={<PortfolioPage />} />
                </Routes>
                <Contact showModal={showChatModal} setShowModal={setShowChatModal} />
            </div>
        </BrowserRouter>
    );
};

export default App;