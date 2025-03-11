import React from 'react';
import { Link } from 'react-router-dom';
import './Gallery.css';
import one from './one.jpg';

const GalleryPage = () => {
    const images = [
        { id: 1, src: one, title: 'Project 1' },
        // { id: 2, src: '/placeholder2.jpg', title: 'Project 2' },
        // Add more images
    ];

    return (
        <div className="gallery-page">
            <Link to="/" className="back-button">← Back to Home</Link>
            <h1>Our Gallery</h1>
            <div className="gallery-grid">
                {images.map(img => (
                    <div key={img.id} className="gallery-item">
                        <img src={img.src} alt={img.title} />
                        <div className="gallery-overlay">
                            <h3>{img.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default GalleryPage;
