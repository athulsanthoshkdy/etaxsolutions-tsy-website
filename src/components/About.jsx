import React from 'react';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <h2 data-aos="fade-up">About etax Solution - Your Financial Allies</h2>
                <div className="about-content">
                    <div className="about-text" data-aos="fade-right">
                        <p>At **etax Solution**, located in the heart of **Thamarassery**, we are dedicated to providing precise, timely, and client-focused tax consultancy services. Our mission is to simplify the complexities of taxation, ensuring peace of mind for both individuals and businesses.</p>
                        <p>We believe in building lasting relationships through transparency, trust, and exceptional service. Our experienced team leverages modern tools and in-depth knowledge to offer tailored solutions that empower you to achieve your financial goals.</p>
                    </div>
                    <div className="about-image" data-aos="fade-left">
                        <img src="https://source.unsplash.com/600x400/?team,office" alt="etax Solutions Team" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;