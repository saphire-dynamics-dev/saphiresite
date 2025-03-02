import React from 'react';
import { FaCode, FaMobile, FaCloud, FaRobot, FaChartLine, FaShieldAlt } from 'react-icons/fa';
import './Solutions.css';

const Solutions = () => {
    const getRandomBorderClasses = () => {
        const corners = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];
        const numCorners = Math.floor(Math.random() * 3) + 1; // Random number between 1 and 3
        const selectedCorners = corners.sort(() => 0.5 - Math.random()).slice(0, numCorners);
        return selectedCorners.join(' ');
    };

    const solutionTypes = [
        {
            icon: <FaCode />,
            title: "Custom Software Development",
            description: "Tailored solutions built from scratch to meet your specific business needs. We create scalable, robust applications that drive business growth.",
            size: 'large'
        },
        {
            icon: <FaRobot />,
            title: "AI & Machine Learning",
            description: "Intelligent automation and data-driven decision making systems that transform your business operations.",
            size: 'medium'
        },
        {
            icon: <FaCloud />,
            title: "Cloud Solutions",
            description: "Scalable infrastructure services",
            size: 'small'
        },
        {
            icon: <FaMobile />,
            title: "Mobile Development",
            description: "Cross-platform solutions",
            size: 'small'
        },
        {
            icon: <FaChartLine />,
            title: "Business Analytics",
            description: "Data-driven insights for strategic decisions. Comprehensive reporting and visualization tools.",
            size: 'medium'
        },
        {
            icon: <FaShieldAlt />,
            title: "Cybersecurity",
            description: "Protection for your digital assets",
            size: 'small'
        }
    ];

    return (
        <div id="solutions" className="solutions-grid">
            <h2 className="solutions-title">Our Custom Solutions</h2>
            <div className="solutions-container">
                {solutionTypes.map((solution, index) => (
                    <div 
                        className={`solution-card ${solution.size} ${getRandomBorderClasses()}`}
                        key={index}
                    >
                        <div className="solution-icon">{solution.icon}</div>
                        <h3 className="solution-card-title">{solution.title}</h3>
                        <p className="solution-description">{solution.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Solutions;
