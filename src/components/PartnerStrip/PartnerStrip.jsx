import React from 'react';
import './PartnerStrip.css';
import fcezaria from '../../assets/FCE.ZARIA.png';
import spoor from '../../assets/SPOOR.LOGO.png';
import kastlea from '../../assets/KASTLEA.png';
import crafters from '../../assets/CRAFTERS.LOGO.png';
import remita from '../../assets/REMITA.LOGO.png';
import vio from '../../assets/VIO.LOGO.png';
// import lengus from '../../assets/LENGUS.png';
import fec from "../../assets/FEC-PR.LOGO.png";

const PartnerStrip = () => {
    const partners = [
        {
            id: 1,
            name: 'Kastlea',
            description: 'Strategic Technology Partner',
            logo: kastlea,
            size: 'large',
            link: "#"
        },
        {
            id: 2,
            name: 'Spoor and Kairos',
            description: 'Innovation Solutions Partner',
            logo: spoor,
            size: 'medium',
            link: "#"
        },
        {
            id: 3,
            name: 'FCE Zaria',
            description: 'Educational Institution Partner',
            logo: fcezaria,
            size: 'medium',
            link: "#"
        },
        {
            id: 4,
            name: 'FEC-PR',
            description: 'Government Relations Partner',
            logo: fec,
            size: 'small',
            link: "#"
        },
        {
            id: 5,
            name: 'Remita',
            description: 'Payment Solutions Partner',
            logo: remita,
            size: 'medium',
            link: "#"
        },
        {
            id: 6,
            name: 'Crafters Tentacles',
            description: 'Creative Technology Partner',
            logo: crafters,
            size: 'small',
            link: "#"
        },
        {
            id: 7,
            name: 'VIO',
            description: 'Government Agency Partner',
            logo: vio,
            size: 'medium',
            link: "#"
        },
        // {
        //     id: 8,
        //     name: 'Lengus',
        //     description: 'Technology Solutions Partner',
        //     logo: `https://placehold.co/400x200/1a1a1a/ffffff?text=Lengus`,
        //     size: 'small',
        //     link: "#"
        // }
    ];

    return (
        <div className="partner-strip">
            <div className="strip-content">
                {/* Duplicate partners for seamless loop */}
                {[...partners, ...partners].map((partner, index) => (
                    <a 
                        key={`${partner.id}-${index}`} 
                        href={partner.link}
                        className={`partner-logo ${partner.size}`}
                        title={partner.description}
                    >
                        <img src={partner.logo} alt={partner.name} />
                        <span className="partner-tooltip">{partner.description}</span>
                    </a>
                ))}
            </div>
        </div>
    );
};

export default PartnerStrip;
