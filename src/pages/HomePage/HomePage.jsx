// src/pages/HomePage/HomePage.jsx
import React from "react";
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

const HomePage = ({ showChatModal, setShowChatModal }) => {
  return (
    <div className="home-page">
      <Navbar setShowChatModal={setShowChatModal} />
      <HeroSection />
      <IntroSection />
      <Solutions />
      <FeaturedGrid />
      <Testimonials />
      <AboutUsPage />
      <Partners />
      <Showcase />
      <Contact showModal={showChatModal} setShowModal={setShowChatModal} />
      <Footer />
    </div>
  );
};

export default HomePage;
