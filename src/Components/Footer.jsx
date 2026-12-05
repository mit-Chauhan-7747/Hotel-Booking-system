import React from "react";
import { Link } from "react-router-dom";
import "../Styles/Footer.css";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Column 1: Brand Info */}
        <div className="footer-section">
          <h2 className="footer-logo">LuxuryStay</h2>
          <p className="footer-desc">
            Experience comfort, elegance, and unforgettable hospitality at our
            luxury hotel and resort.
          </p>
        </div>

        {/* Column 2: Quick Navigation Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/" onClick={scrollToTop}>Home</Link></li>
            <li><Link to="/about" onClick={scrollToTop}>About Us</Link></li>
            <li><Link to="/rooms" onClick={scrollToTop}>Rooms & Suites</Link></li>
            <li><Link to="/contact" onClick={scrollToTop}>Contact</Link></li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>📍 Beach Road, Goa / Gujarat, India</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ info@luxurystay.com</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} LuxuryStay Hotel. All rights reserved.</p>
        <button className="back-to-top" onClick={scrollToTop}>
          ↑ Top
        </button>
      </div>
    </footer>
  );
}

export default Footer;
