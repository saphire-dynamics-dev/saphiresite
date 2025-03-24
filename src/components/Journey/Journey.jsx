import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaFlag,
  FaRocket,
  FaUsers,
  FaAward,
  FaGlobe,
  FaArrowRight,
} from "react-icons/fa";
import "./Journey.css";
import ModernGrid from "../ModernGrid/ModernGrid";
import Partners from "../Partners/Partners";

const Journey = () => {
  const [selectedNode, setSelectedNode] = useState(null);

  const milestones = [
    {
      year: "2018",
      month: "March",
      title: "Foundation Era",
      description:
        "Established with a mission to deliver innovative digital solutions",
      achievement: "Successfully launched first enterprise project",
      icon: <FaFlag />,
    },
    {
      year: "2019",
      month: "August",
      title: "Market Growth",
      description:
        "Expanded service portfolio and client base across industries",
      achievement: "Reached 25+ active clients",
      icon: <FaRocket />,
    },
    {
      year: "2020",
      month: "October",
      title: "Digital Evolution",
      description: "Pivoted to remote-first solutions during global changes",
      achievement: "100% client retention during transition",
      icon: <FaGlobe />,
    },
    {
      year: "2021",
      month: "June",
      title: "Team Expansion",
      description: "Doubled team size and launched training programs",
      achievement: "Built specialized departments",
      icon: <FaUsers />,
    },
    {
      year: "2023",
      month: "January",
      title: "Innovation Peak",
      description: "Pioneering AI and cloud-native solutions",
      achievement: "Industry recognition awards",
      icon: <FaAward />,
    },
  ];

  return (
    <section className="journey-section">
      <div className="journey-circles">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
        <div className="circle circle-4"></div>
        <div className="circle circle-5"></div>
        <div className="circle circle-6"></div>
      </div>

      <motion.div className="journey-header">
        <h2>Our Journey</h2>
        <p>A story of continuous innovation</p>
      </motion.div>

      <div className="journey-timeline">
        <div className="timeline-line">
          {milestones.map((milestone, index) => (
            <div
              key={index}
              className="timeline-node"
              style={{
                left: `${20 + index * 15}%`,
              }}
              onClick={() => setSelectedNode(index)}
            >
              <div className="timeline-node-content">
                <motion.div
                  className="milestone-content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.2 }}
                >
                  <div className="milestone-header">
                    <div className="milestone-icon">{milestone.icon}</div>
                    <div className="milestone-date">
                      {milestone.month} {milestone.year}
                    </div>
                  </div>
                  <h3 className="milestone-title">{milestone.title}</h3>
                  <p className="milestone-description">
                    {milestone.description}
                  </p>
                  <div className="milestone-achievement">
                    ✨ {milestone.achievement}
                  </div>
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* <Partners /> */}
      {/* <ModernGrid /> */}
    </section>
  );
};

export default Journey;
