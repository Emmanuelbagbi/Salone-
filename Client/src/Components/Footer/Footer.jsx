import React from "react";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand Section */}
        <div className="footer-section brand">
          <h2 className="footer-logo">Laser Med Spa</h2>
          <p className="footer-tagline">
            Medical Aesthetics & Laser treatments. Dermal Fillers, Weight Loss Injections, and Anti-wrinkle Injections.
          </p>
          <div className="social-icons">
            <a href="https://instagram.com/lasermedspang" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" aria-label="Pinterest"><FaPinterestP /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li className="footer-link-item"><a href="#" className="footer-link">Home</a></li>
            <li className="footer-link-item"><a href="#" className="footer-link">Treatments</a></li>
            <li className="footer-link-item"><a href="#" className="footer-link">Our Service</a></li>
            <li className="footer-link-item"><a href="#" className="footer-link">Products</a></li>
            <li className="footer-link-item"><a href="#" className="footer-link">Contact</a></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div className="footer-section">
          <h3>Customer Service</h3>
          <ul className="footer-links">
            <li className="footer-link-item"><a href="#" className="footer-link">Booking Policy</a></li>
            <li className="footer-link-item"><a href="#" className="footer-link">Privacy Policy</a></li>
            <li className="footer-link-item"><a href="#" className="footer-link">Terms Of Service</a></li>
            <li className="footer-link-item"><a href="#" className="footer-link">FAQ</a></li>
          </ul>
        </div>

        {/* Contact Us */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <div className="contact-info">
            <p>27 Bishop Dimieari Street,</p>
            <p>Port Harcourt, Nigeria</p>
            <p className="contact-margin">09092220005</p>
            <p>info@lasermedspang.com</p>
          </div>
        </div>

        {/* Subscribe */}
        <div className="footer-section subscribe">
          <h3>Subscribe</h3>
          <p>Get updates on our latest treatments and spa news.</p>
          <form className="subscribe-form">
            <input type="email" placeholder="Enter your email" />
            <button type="submit">SUBSCRIBE</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Laser Med Spa. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
