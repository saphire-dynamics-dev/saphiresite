import React from 'react';
import './Partners.css';

const Partners = () => {
    const partners = [
        { id: 1, name: 'Kastlea', size: 'large' },
        { id: 2, name: 'Spoor and Kairos', size: 'medium' },
        { id: 3, name: 'FCE Zaria', size: 'medium' },
        { id: 4, name: 'FEC-PR', size: 'small' },
        { id: 5, name: 'Remita', size: 'medium' },
        { id: 6, name: 'Crafters Tentacles', size: 'small' },
        { id: 7, name: 'VIO', size: 'medium' },
        { id: 8, name: 'Lengus', size: 'small' }
    ];

    return (
        <div id="partners" className="partners-section">
            <h2 className="partners-title">Our Trusted Partners</h2>
            <div className="partners-scroll">
                <div className="partners-grid">
                    {partners.map(partner => (
                        <div 
                            key={partner.id} 
                            className={`partner-card ${partner.size}`}
                        >
                            <span className="partner-name">{partner.name}</span>
                        </div>
                    ))}
                </div>
                <div className="partners-grid">
                    {partners.map(partner => (
                        <div 
                            key={`dup-${partner.id}`} 
                            className={`partner-card ${partner.size}`}
                        >
                            <span className="partner-name">{partner.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Partners;
