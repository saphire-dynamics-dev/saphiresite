// src/pages/HomePage/HomePage.jsx
import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import HeroSection from '../../components/HeroSection/HeroSection';
import AboutUsPage from '../../components/AboutUs/AboutUsPage';

const HomePage = () => {
  return (
    <div className="home-page">
      <Navbar />
      <HeroSection />
      <AboutUsPage />
      {/* Add more sections as needed */}
    </div>
  );
};

export default HomePage;