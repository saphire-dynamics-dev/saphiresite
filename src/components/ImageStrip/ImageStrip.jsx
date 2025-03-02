import React, { useEffect, useState } from 'react';
import './ImageStrip.css';
import two from '../../assets/laptop3.jpg';
import three from '../../assets/laptop5.jpg';
import eight from '../../assets/cloud1.jpg';
import four from '../../assets/app1.jpg';
import five from '../../assets/graphic1.jpg';
import six from '../../assets/marketing1.jpg';
import seven from '../../assets/training1.jpg';

const ImageStrip = () => {
    const [isLoaded, setIsLoaded] = useState(false);
    
    const images = [
        { id: 1, src: two, alt: "Technology 1" },
        { id: 2, src: three, alt: "Technology 2" },
        { id: 3, src: four, alt: "Technology 3" },
        { id: 4, src: five, alt: "Technology 4" },
        { id: 5, src: six, alt: "Technology 5" },
        { id: 6, src: seven, alt: "Technology 6" },
        { id: 7, src: eight, alt: "Technology 7" }, // Added more images
        { id: 8, src: two, alt: "Technology 8" } // for smoother scrolling
    ];

    useEffect(() => {
        Promise.all(
            images.map(image => {
                return new Promise((resolve, reject) => {
                    const img = new Image();
                    img.onload = resolve;
                    img.onerror = reject;
                    img.src = image.src;
                });
            })
        ).then(() => setIsLoaded(true));
    }, []);

    return (
        <div className="image-strip">
            <div className={`image-scroll ${isLoaded ? 'loaded' : ''}`}>
                <div className="image-row">
                    {images.map(image => (
                        <div key={image.id} className="image-container">
                            <img 
                                src={image.src} 
                                alt={image.alt}
                                loading="eager"
                            />
                        </div>
                    ))}
                </div>
                <div className="image-row">
                    {images.map(image => (
                        <div key={`dup-${image.id}`} className="image-container">
                            <img 
                                src={image.src} 
                                alt={image.alt}
                                loading="eager"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ImageStrip;
