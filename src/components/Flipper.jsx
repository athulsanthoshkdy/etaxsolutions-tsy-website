import React, { useState, useEffect, useRef } from 'react';

const flipperContent = [
    {
        image:  require('../assets/images/tax_regime.jpg'),
        title: 'Navigating the New Tax Regime',
        description: 'Understanding the changes for individuals.'
    },
    {
        image:  require('../assets/images/business.jpg'),
        title: 'GST Updates for Small Businesses',
        description: 'Key changes to simplify compliance.'
    },
    {
        image:  require('../assets/images/invoice.jpg'),
        title: 'E-invoicing: What You Need to Know',
        description: 'Mandatory e-invoicing for businesses.'
    },
    {
        image:  require('../assets/images/tax_savings.jpg'),
        title: 'Maximize Your Tax Savings',
        description: 'Expert tips for deductions and exemptions.'
    }
];

const Flipper = () => {
    const [currentFlipperIndex, setCurrentFlipperIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const flipperIntervalRef = useRef(null); // Ref to hold the interval ID

    const updateFlipperContent = (index) => {
        const nextIndex = (index + 1) % flipperContent.length;
        const currentFrontContent = flipperContent[index];
        const nextBackContent = flipperContent[nextIndex];

        return { currentFrontContent, nextBackContent };
    };

    const flipCard = () => {
        setIsFlipped(true); // Trigger the flip animation

        setTimeout(() => {
            setCurrentFlipperIndex(prevIndex => (prevIndex + 1) % flipperContent.length);
            setIsFlipped(false); // Reset flipped state after content update for next flip
        }, 800); // Matches CSS transition duration
    };

    useEffect(() => {
        // Start auto-flip
        flipperIntervalRef.current = setInterval(flipCard, 5000);

        // Cleanup interval on component unmount
        return () => {
            if (flipperIntervalRef.current) {
                clearInterval(flipperIntervalRef.current);
            }
        };
    }, []); // Empty dependency array means this runs once on mount and cleans up on unmount

    const handleDotClick = (index) => {
        if (flipperIntervalRef.current) {
            clearInterval(flipperIntervalRef.current); // Stop auto-flip
        }
        setCurrentFlipperIndex(index);
        setIsFlipped(false); // Ensure it's showing front based on new index immediately

        // Restart auto-flip after a delay or user interaction
        flipperIntervalRef.current = setInterval(flipCard, 5000);
    };

    const { currentFrontContent, nextBackContent } = updateFlipperContent(currentFlipperIndex);

    return (
        <section id="flipper-section" className="flipper-section">
            <div className="container">
                <h2 data-aos="fade-up">Insights & Updates</h2>
                <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">Stay informed with the latest in tax regulations and financial trends.</p>

                <div className="flipper-wrapper" data-aos="flip-up" data-aos-duration="1200">
                    <div className={`flipper-card ${isFlipped ? 'flipped' : ''}`}>
                        <div className="flipper-front">
                            <img src={currentFrontContent.image} alt={currentFrontContent.title} />
                            <div className="flipper-overlay">
                                <h3>{currentFrontContent.title}</h3>
                                <p>{currentFrontContent.description}</p>
                            </div>
                        </div>
                        <div className="flipper-back">
                            <img src={nextBackContent.image} alt={nextBackContent.title} />
                            <div className="flipper-overlay">
                                <h3>{nextBackContent.title}</h3>
                                <p>{nextBackContent.description}</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flipper-dots">
                    {flipperContent.map((_, index) => (
                        <span
                            key={index}
                            className={`flipper-dot ${currentFlipperIndex === index ? 'active' : ''}`}
                            onClick={() => handleDotClick(index)}
                        ></span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Flipper;