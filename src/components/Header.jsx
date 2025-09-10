import React from 'react';

const Header = ({ isScrolled, isNavOpen, toggleNav, setCurrentPage }) => {
    // This component is now primarily for the main website header.
    // The TaskManagerHeader will be used for the portal.

    const handleNavClick = (e, target) => {
        if (target === 'employee-login') {
            e.preventDefault();
            setCurrentPage('taskManager'); // Switch to task manager page
            toggleNav(); // Close mobile nav if open
        } else if (target === 'home') {
            // This is for clicking the logo to go back to the main homepage
            e.preventDefault();
            setCurrentPage('home');
            toggleNav();
        }
        // Other # links are handled by App.js's useEffect for smooth scrolling
    };

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <a href="#home" className="logo" onClick={(e) => handleNavClick(e, 'home')}>
                    <span className="logo-e">e</span><span className="logo-tax-header">tax Solutions</span>
                </a>
                <nav className={`nav ${isNavOpen ? 'nav-open' : ''}`}>
                    <button className="nav-toggle" aria-label="toggle navigation" onClick={toggleNav}>
                        <span className="hamburger"></span>
                    </button>
                    <ul className={`nav-list ${isNavOpen ? 'active' : ''}`}>
                        <li className="nav-item"><a href="#home" className="nav-link">Home</a></li>
                        <li className="nav-item"><a href="#services" className="nav-link">Services</a></li>
                        <li className="nav-item"><a href="#about" className="nav-link">About Us</a></li>
                        <li className="nav-item"><a href="#our-promise" className="nav-link">Our Promise</a></li>
                        <li className="nav-item"><a href="#team" className="nav-link">Our Team</a></li>
                        <li className="nav-item"><a href="#flipper-section" className="nav-link">Insights</a></li>
                        <li className="nav-item"><a href="#contact" className="nav-link">Contact</a></li>
                        {/* Updated Employee Login link */}
                        <li className="nav-item">
                            <a
                                href="#employee-login"
                                className="nav-link"
                                onClick={(e) => handleNavClick(e, 'employee-login')}
                            >
                                Employee Login
                            </a>
                        </li>
                    </ul>
                    <a href="#contact" className="cta-button nav-cta">Get a Free Consultation</a>
                </nav>
            </div>
        </header>
    );
};

export default Header;
