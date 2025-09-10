import React from 'react';

const services = [
    { icon: '🧾', title: 'GST Registration', description: 'Get your business GST-compliant with quick registration.' },
    { icon: '📥', title: 'GST Return Filing', description: 'Timely and accurate GST return filing made easy.' },
    { icon: '💰', title: 'Income Tax Return Filing', description: 'Maximize refunds and stay compliant with expert ITR filing.' },
    { icon: '📝', title: 'TDS Return Filing', description: 'Efficient TDS return filing to avoid penalties.' },
    { icon: '📜', title: 'Preparation of Partnership Deed', description: 'Draft legally sound partnership deeds with ease.' },
    { icon: '🏢', title: 'Company Registration', description: 'Start your business journey with smooth company setup.' },
    { icon: '✅', title: 'Finalisation of Accounts', description: 'Accurate account finalisation for stress-free audits.' },
    { icon: '🔐', title: 'Digital Signature', description: 'Secure your digital identity with verified signatures.' },
    { icon: '📑', title: 'Project Report', description: 'Professional project reports for funding and planning.' },
];

const Services = () => {
    return (
        <section id="services" className="services-section">
            <div className="container">
                <h2 data-aos="fade-up">Our Comprehensive Tax Solutions</h2>
                <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">Tailored services to meet your individual and business tax needs.</p>
                <div className="service-grid">
                    {services.map((service, index) => (
                        <div
                            className="service-card"
                            data-aos="fade-up"
                            data-aos-delay={100 * (index + 1)}
                            key={index}
                        >
                            <div className="icon">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;