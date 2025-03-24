import React from 'react';
import { FaCode, FaCloud, FaMobile, FaPalette, FaChartLine, FaGraduationCap } from 'react-icons/fa';
import './Solutions.css';

const Solutions = () => {
    const solutions = [
        {
            title: 'Web Development',
            description: 'Custom web applications and responsive websites built with modern technologies and best practices',
            icon: <FaCode />,
            size: 'large'
        },
        {
            title: 'Cloud Solutions',
            description: 'Scalable cloud infrastructure and services',
            icon: <FaCloud />,
            size: 'medium'
        },
        {
            title: 'Mobile Development',
            description: 'Native and cross-platform mobile apps',
            icon: <FaMobile />,
            size: 'small'
        },
        {
            title: 'Graphics Design',
            description: 'Creative design solutions for your brand',
            icon: <FaPalette />,
            size: 'medium'
        },
        {
            title: 'Digital Marketing',
            description: 'Strategic digital marketing campaigns',
            icon: <FaChartLine />,
            size: 'small'
        },
        {
            title: 'Training',
            description: 'Professional IT skills development',
            icon: <FaGraduationCap />,
            size: 'large2'
        }
    ];

    return (
        <div className="solutions-grid">
            <h2 className="solutions-title">Our Custom Solutions</h2>
            <div className="solutions-container">
                {solutions.map((solution, index) => (
                    <div key={index} className={`solution-card ${solution.size}`}>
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
