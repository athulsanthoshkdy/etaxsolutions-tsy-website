import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-logo">
                        <span className="logo-e">e</span><span className="logo-tax-footer">tax Solution</span>
                    </div>
                    <ul className="footer-links">
                        <li><a href="#home">Home</a></li>
                        <li><a href="#services">Services</a></li>
                        <li><a href="#about">About Us</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                    <div className="social-icons">
                        <a href="#" aria-label="Facebook"><img src="https://via.placeholder.com/24x24?text=F" alt="Facebook" /></a>
                        <a href="#" aria-label="LinkedIn"><img src="https://via.placeholder.com/24x24?text=L" alt="LinkedIn" /></a>
                    </div>
                </div>
                <p className="copyright">&copy; 2025 etax Solution. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;