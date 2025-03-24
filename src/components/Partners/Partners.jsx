import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import './Partners.css';
import fcezaria from '../../assets/FCE.ZARIA.png';
import spoor from '../../assets/SPOOR.LOGO.png';
import kastlea from '../../assets/KASTLEA.png';
import crafters from '../../assets/CRAFTERS.LOGO.png';
import remita from '../../assets/REMITA.LOGO.png';
import vio from '../../assets/VIO.LOGO.png';
// import lengus from '../../assets/LENGUS.png';
import fec from "../../assets/FEC-PR.LOGO.png";

const Partners = () => {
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
        <section className="partners-section">
            <div className="partners-background">
                <div className="morph-shape shape-1"></div>
                <div className="morph-shape shape-2"></div>
                <div className="morph-shape shape-3"></div>
            </div>

            <div className="partners-content">
                <h2 className="section-title">Our Partners</h2>
                <p className="section-subtitle">Collaborating with industry leaders to deliver excellence</p>

                <div className="partners-grid">
                    {partners.map((partner, index) => (
                        <motion.div
                            key={partner.id}
                            className={`partner-card ${partner.size}`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                        >
                            <div className="partner-logo">
                                <img src={partner.logo} alt={partner.name} />
                            </div>
                            <h3>{partner.name}</h3>
                            <p>{partner.description}</p>
                            <motion.a 
                                href={partner.link}
                                className="learn-more"
                                whileHover={{ x: 5 }}
                            >
                                Learn More <FaArrowRight />
                            </motion.a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Partners;
