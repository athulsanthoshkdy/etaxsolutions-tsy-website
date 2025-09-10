import React from 'react';

const teamMembers = [
    {
        photo: require('../assets/images/Suraj.jpg'),
        name: 'UK Suraj',
        title: 'Founder & Lead Tax Consultant',
        bio: '',
        social: { linkedin: '#', email: '#' }
    },
    
];

const Team = () => {
    return (
        <section id="team" className="team-section">
            <div className="container">
                <h2 data-aos="fade-up">Meet Our Dedicated Team</h2>
                <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">The faces behind your financial success – experts committed to your peace of mind.</p>
                <div className="team-grid">
                    {teamMembers.map((member, index) => (
                        <div
                            className="team-member"
                            data-aos={index === 0 ? 'fade-right' : (index === 1 ? 'fade-up' : 'fade-left')}
                            data-aos-delay={100 * (index + 1)}
                            key={index}
                        >
                            <div className="member-photo-wrapper">
                                <img src={member.photo} alt={member.name} className="member-photo" />
                            </div>
                            <h3>{member.name}</h3>
                            <p className="member-title">{member.title}</p>
                            <div className="member-social">
                                <a href={member.social.linkedin} aria-label="LinkedIn"><img src="https://via.placeholder.com/20x20?text=L" alt="LinkedIn" /></a>
                                <a href={member.social.email} aria-label="Email"><img src="https://via.placeholder.com/20x20?text=E" alt="Email" /></a>
                            </div>
                            <p className="member-bio">{member.bio}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;