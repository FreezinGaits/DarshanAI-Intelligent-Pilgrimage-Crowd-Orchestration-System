import React from 'react';
import './Footer.css'; // Import the new CSS file

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                {/* About */}
                <div className="footer-about">
                    <div className="footer-logo">
                        <span className="font-bold">[T]</span>
                        <span>PilgrimSafe</span>
                    </div>
                    <p className="footer-description">
                        AI-Powered Pilgrimage Crowd Management System ensuring safe and spiritual experiences at Gujarat's sacred temples.
                    </p>
                    <div className="footer-socials">
                         <a href="#" aria-label="Twitter" className="social-link">Tw</a>
                         <a href="#" aria-label="Facebook" className="social-link">Fb</a>
                         <a href="#" aria-label="LinkedIn" className="social-link">In</a>
                         <a href="#" aria-label="GitHub" className="social-link">Gh</a>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="footer-quick-links">
                    <h4 className="footer-heading">Quick Links</h4>
                    <ul className="footer-links-list">
                        <li><a href="#">Home</a></li>
                        <li><a href="#">Dashboard</a></li>
                    </ul>
                </div>
                
                {/* System Links */}
                <div className="footer-system-links">
                    <h4 className="footer-heading">System</h4>
                    <ul className="footer-links-list">
                        <li><a href="#">Alerts</a></li>
                        <li><a href="#">Settings</a></li>
                    </ul>
                </div>

                {/* Contact */}
                <div className="footer-contact">
                    <h4 className="footer-heading">Contact Info</h4>
                    <div className="footer-contact-info">
                        <p>
                            <span className="contact-icon">[L]</span> Gujarat, India
                        </p>
                        <p>
                           <span className="contact-icon">[P]</span> +91 98765 43210
                        </p>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="footer-bottom-bar">
                <div className="footer-bottom-content">
                    <p className="footer-copyright">&copy; 2025 PilgrimSafe. All rights reserved.</p>
                    <div className="footer-legal-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
