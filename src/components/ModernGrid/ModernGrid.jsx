import React from 'react';
import { motion } from 'framer-motion';
import './ModernGrid.css';

const ModernGrid = () => {
    const gridContent = {
        financial: {
            title: "Proven Track Record",
            description: "Our portfolio includes successful software solutions and professional training programs that have empowered over 500 individuals and transformed 50+ businesses across Nigeria.",
            balance: "₦45M+",
            taxRate: "98%",
            progress: 98
        },
        process: {
            title: "Dual Excellence",
            description: "We excel in both custom software development and comprehensive IT training, offering a unique blend of technical expertise and educational prowess.",
            steps: ["Assess", "Customize", "Implement", "Empower"]
        },
        metrics: {
            title: "Training Impact",
            description: "Our IT training programs boast exceptional completion rates and career advancement success stories.",
            data: [85, 90, 92, 95, 97, 98]
        },
        team: {
            title: "Expert Educators",
            description: "Our team includes both skilled developers and certified IT trainers, ensuring comprehensive technology solutions and quality education.",
            gridImages: Array(9).fill(null)
        }
    };

    return (
        <section className="modern-grid-section">
            <motion.div 
                className="grid-container"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
            >
                {/* Financial Card */}
                <motion.div 
                    className="grid-card financial-card"
                    whileHover={{ y: -5 }}
                >
                    <div className="financial-summary">
                        <h3>{gridContent.financial.balance}</h3>
                        <div className="tax-info">
                            <span>Tax Rate: {gridContent.financial.taxRate}</span>
                            <div className="progress-bar">
                                <div 
                                    className="progress" 
                                    style={{width: `${gridContent.financial.progress}%`}}
                                />
                            </div>
                        </div>
                    </div>
                    <h4>{gridContent.financial.title}</h4>
                    <p>{gridContent.financial.description}</p>
                </motion.div>

                {/* Process Card */}
                <motion.div 
                    className="grid-card process-card"
                    whileHover={{ y: -5 }}
                >
                    <div className="process-diagram">
                        {gridContent.process.steps.map((step, index) => (
                            <div key={index} className="process-step">
                                <span className="step-number">{index + 1}</span>
                                <span className="step-label">{step}</span>
                            </div>
                        ))}
                    </div>
                    <h4>{gridContent.process.title}</h4>
                    <p>{gridContent.process.description}</p>
                </motion.div>

                {/* Metrics Card */}
                <motion.div 
                    className="grid-card metrics-card"
                    whileHover={{ y: -5 }}
                >
                    <div className="metrics-chart">
                        {gridContent.metrics.data.map((value, index) => (
                            <div 
                                key={index} 
                                className="chart-bar"
                                style={{ height: `${value}%` }}
                            >
                                <span className="tooltip">{value}%</span>
                            </div>
                        ))}
                    </div>
                    <h4>{gridContent.metrics.title}</h4>
                    <p>{gridContent.metrics.description}</p>
                </motion.div>

                {/* Team Card */}
                <motion.div 
                    className="grid-card team-card"
                    whileHover={{ y: -5 }}
                >
                    <div className="team-grid">
                        {gridContent.team.gridImages.map((_, index) => (
                            <div key={index} className="team-grid-item" />
                        ))}
                    </div>
                    <h4>{gridContent.team.title}</h4>
                    <p>{gridContent.team.description}</p>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default ModernGrid;
