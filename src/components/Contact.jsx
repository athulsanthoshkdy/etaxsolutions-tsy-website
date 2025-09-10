import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <h2 data-aos="fade-up">Ready to Simplify Your Taxes?</h2>
                <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">Get in touch with etax Solutions today for expert guidance and peace of mind.</p>
                <a href="mailto:etaxtsy@gmail.com" className="cta-button secondary-cta" data-aos="zoom-in" data-aos-delay="400">Book a Free Consultation</a>
                <div className="contact-info" data-aos="fade-up" data-aos-delay="500">
                    <p>📍 Near Christian Church, Thamarassery</p>
                    <p>📞 9142385866</p>
                    <p>✉️ etaxtsy@gmail.com</p>
                </div>
            </div>
        </section>
    );
};

export default Contact;