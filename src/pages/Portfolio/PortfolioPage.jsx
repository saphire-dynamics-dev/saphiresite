import React, { useState, useEffect } from 'react';
import './PortfolioPage.css';

const projects = [
    {
        id: 1,
        title: "E-commerce Platform",
        category: "web",
        color: "#FF6B6B",
        description: "Modern online shopping experience"
    },
    {
        id: 2,
        title: "Health App",
        category: "mobile",
        color: "#4ECDC4",
        description: "Fitness tracking application"
    },
    {
        id: 3,
        title: "Brand Identity",
        category: "design",
        color: "#96CEB4",
        description: "Corporate branding project"
    },
    {
        id: 7,
        title: "Social Media Campaign",
        category: "graphics",
        color: "#FFB6C1",
        description: "Brand identity and social media designs"
    },
    {
        id: 8,
        title: "Corporate Training",
        category: "training",
        color: "#98FB98",
        description: "Technical skills development program"
    },
    {
        id: 9,
        title: "Marketing Materials",
        category: "graphics",
        color: "#87CEEB",
        description: "Print and digital marketing assets"
    },
    {
        id: 10,
        title: "Dev Bootcamp",
        category: "training",
        color: "#DDA0DD",
        description: "Intensive coding bootcamp program"
    }
];

const categories = ["all", "web", "mobile", "design", "cloud", "graphics", "training"];

const PortfolioPage = () => {
    const [activeCategory, setActiveCategory] = useState("all");
    const [filteredProjects, setFilteredProjects] = useState(projects);

    useEffect(() => {
        setFilteredProjects(
            activeCategory === "all"
                ? projects
                : projects.filter(project => project.category === activeCategory)
        );
    }, [activeCategory]);

    return (
        <div className="portfolio-page">
            <div className="portfolio-header">
                <h1>Our Work</h1>
                <p>Explore our latest projects</p>
                
                <div className="category-filters">
                    {categories.map(category => (
                        <button
                            key={category}
                            className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category.charAt(0).toUpperCase() + category.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            <div className="projects-grid">
                {filteredProjects.map(project => (
                    <div
                        key={project.id}
                        className="project-card"
                        style={{ backgroundColor: project.color }}
                    >
                        <div className="project-content">
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                            <span className="category-tag">{project.category}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PortfolioPage;
