import React from "react";
import "./Footer.css";
import { FaFacebook, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Left Side */}
        <div className="footer-left">
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <FaFacebook />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
          </div>
          <p className="follow-text">Follow Us</p>
        </div>

        {/* Right Side */}
        <div className="footer-right">
          <p className="about-text">Design by ManikantaSwami</p>
          <p className="copyright">
            © {new Date().getFullYear()} BookHub. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
