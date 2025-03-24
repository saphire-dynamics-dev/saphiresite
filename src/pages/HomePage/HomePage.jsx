// src/pages/HomePage/HomePage.jsx
import React, { useEffect } from "react";
import Navbar from "../../components/Navbar/Navbar";
import HeroSection from "../../components/HeroSection/HeroSection";
import IntroSection from "../../components/IntroSection/IntroSection";
import Solutions from "../../components/Solutions/Solutions";
import FeaturedGrid from "../../components/FeaturedGrid/FeaturedGrid";
import AboutUsPage from "../../components/AboutUs/AboutUsPage";
import Partners from "../../components/Partners/Partners";
import Showcase from "../../components/Showcase/Showcase";
import Footer from "../../components/Footer/Footer";
import Contact from "../../components/Contact/Contact";
import Testimonials from "../../components/Testimonials/Testimonials";
import Newsletter from "../../components/Newsletter/Newsletter";
import VisionSection from '../../components/VisionSection/VisionSection';

const HomePage = ({ showChatModal, setShowChatModal }) => {
    useEffect(() => {
        // Reset scroll position
        window.scrollTo(0, 0);
        
        // Dispatch custom event to trigger re-observation
        document.dispatchEvent(new CustomEvent('routeChange'));
        
        // Reset animations by removing is-visible class
        const elements = document.querySelectorAll('.fade-in-section');
        elements.forEach(el => el.classList.remove('is-visible'));
    }, []);

    return (
        <div className="home-page">
            <Navbar setShowChatModal={setShowChatModal} />
            <HeroSection />
            <FeaturedGrid />
            <AboutUsPage />
            {/* <Solutions /> */}
            <IntroSection />
            <VisionSection />
            <Testimonials />
            <Newsletter />
            {/* <Showcase /> */}
            {/* <Partners /> */}
            <Contact showModal={showChatModal} setShowModal={setShowChatModal} />
            <Footer />
        </div>
    );
};

export default HomePage;
