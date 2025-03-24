import React from "react";
import { motion } from "framer-motion";
import { FaQuoteRight, FaLightbulb, FaTrophy, FaRocket } from "react-icons/fa";
import "./AboutUsPage.css";
import Journey from "../../components/Journey/Journey";
import Footer from "../../components/Footer/Footer";
import Partners from "../../components/Partners/Partners";
import Newsletter from "../../components/Newsletter/Newsletter";
import ModernGrid from "../../components/ModernGrid/ModernGrid";
import InfoSection from "../../components/InfoSection/InfoSection";
import TextSection from "../../components/TextSection/TextSection";
import MissionSection from "../../components/MissionSection/MissionSection";
import ImpactSection from "../../components/ImpactSection/ImpactSection";
import ValuesSection from "../../components/ValuesSection/ValuesSection";
import PartnerStrip from "../../components/PartnerStrip/PartnerStrip";

const AboutUsPage = () => {
  

  const visionContent = {
    tagline: "Think Different. Build Better.",
    mainHeading: "Empowering Digital Innovation",
    description:
      "We believe in creating technology that enriches lives and transforms businesses. Our approach combines Apple's dedication to excellence with Microsoft's commitment to empowerment.",
    highlights: [
      {
        title: "Innovation DNA",
        description:
          "Just as Apple revolutionized personal computing, we're revolutionizing digital solutions for businesses.",
        stat: "100+",
        statLabel: "Innovation Awards",
      },
      {
        title: "Enterprise Excellence",
        description:
          "Following Microsoft's enterprise-first mindset, we deliver scalable solutions that grow with your business.",
        stat: "50+",
        statLabel: "Enterprise Clients",
      },
      {
        title: "Human-Centered",
        description:
          "Technology should feel invisible yet impactful. We create solutions that feel natural and intuitive.",
        stat: "95%",
        statLabel: "Client Satisfaction",
      },
    ],
  };

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="pin-hero">
        <div className="pin-hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Discover Our Story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Innovation meets excellence in every project
          </motion.p>
        </div>

        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <div className="scroll-text">Scroll to explore</div>
        </motion.div>
      </section>

      <InfoSection />

      <section className="about-partners-section">
        <h3>Our Partners</h3>
        <p>Working with industry leaders to deliver excellence</p>
        <PartnerStrip />
      </section>

      {/* Vision Section */}
      <section className="vision-section">
        <div className="gradient-background">
          <div className="gradient-overlay"></div>
        </div>

        <div className="vision-content">
          {/* ...existing vision content code... */}
          <motion.span
            className="vision-tagline"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            {visionContent.tagline}
          </motion.span>

          <motion.h2
            className="vision-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {visionContent.mainHeading}
          </motion.h2>

          <motion.p
            className="vision-description"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {visionContent.description}
          </motion.p>

          <div className="vision-highlights">
            {visionContent.highlights.map((highlight, index) => (
              <motion.div
                key={index}
                className="highlight-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * (index + 2) }}
                whileHover={{
                  y: -10,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                }}
              >
                <div className="highlight-content">
                  <h3>{highlight.title}</h3>
                  <p>{highlight.description}</p>
                </div>
                <div className="highlight-stat">
                  <span className="stat-number">{highlight.stat}</span>
                  <span className="stat-label">{highlight.statLabel}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* <Journey /> */}
      <MissionSection />
      <ImpactSection />
      <TextSection />
      <ValuesSection />
      <Newsletter />
      {/* <Partners /> */}
      <Footer />
    </div>
  );
};

export default AboutUsPage;
