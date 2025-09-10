import React from 'react';

const promises = [
    { icon: '✨', title: 'Unwavering Clarity', description: 'Tax laws can be baffling. We demystify the complexities, providing clear, actionable insights every step of the way.' },
    { icon: '🛡️', title: 'Ironclad Reliability', description: 'Rest easy knowing your financial matters are handled with meticulous precision, always on time, every time.' },
    { icon: '💡', title: 'Empowering Guidance', description: 'From simple queries to complex dilemmas, we offer expert advice that empowers you to make informed decisions.' },
];

const OurPromise = () => {
    return (
        <section id="our-promise" className="our-promise-section">
            <div className="container">
                <h2 data-aos="fade-up">Our Promise: Why Clients Thrive With etax Solutions</h2>
                <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">More than just compliance, we offer a partnership built on clarity, confidence, and growth.</p>
                <div className="promise-grid">
                    {promises.map((promise, index) => (
                        <div
                            className="promise-card"
                            data-aos="fade-up"
                            data-aos-delay={200 * (index + 1)}
                            key={index}
                        >
                            <div className="promise-icon">{promise.icon}</div>
                            <h3>{promise.title}</h3>
                            <p>{promise.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OurPromise;