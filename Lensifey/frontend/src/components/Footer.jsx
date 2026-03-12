import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaPinterest,
  FaYoutube,
} from "react-icons/fa";
import { FaCcVisa, FaCcMastercard, FaCcPaypal, FaCcAmex } from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { FiSend } from "react-icons/fi";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="luxury-footer">
      <div className="footer-wave"></div>

      <div className="footer-container">
        {/* Brand Column */}
        <div className="footer-column brand-column">
          <h3 className="footer-logo">Lensifey</h3>
          <p className="brand-description">
            Lensifey brings you premium eyewear crafted for style and clarity.
            Discover a wide range of eyeglasses, sunglasses, and contact lenses
            designed for comfort, fashion, and perfect vision.
          </p>

          <div className="payment-methods">
            <h4>We Accept:</h4>
            <div className="payment-icons">
              <FaCcVisa />
              <FaCcMastercard />
              <FaCcPaypal />
              <FaCcAmex />
            </div>
          </div>
        </div>

        {/* Eyewear Collections */}
        <div className="footer-column">
          <h4 className="footer-title">Eyewears</h4>
          <ul className="footer-links">
            <li>
              <a href="/eyewears/men">Men Eyeglasses</a>
            </li>
            <li>
              <a href="/eyewears/women">Women Eyeglasses</a>
            </li>
            <li>
              <a href="/eyewears/sunglasses">Sunglasses</a>
            </li>
            <li>
              <a href="/eyewears/power-sunglasses">Power Sunglasses</a>
            </li>
            <li>
              <a href="/eyewears/contact-lenses">Contact Lenses</a>
            </li>
            <li>
              <a href="/eyewears/accessories">Accessories</a>
            </li>
          </ul>
        </div>

        {/* Customer Service */}
        <div className="footer-column">
          <h4 className="footer-title">Customer Care</h4>
          <ul className="footer-links">
            <li>
              <a href="/contact">Contact Us</a>
            </li>
            <li>
              <a href="/faq">FAQs</a>
            </li>
            <li>
              <a href="/shipping">Shipping Policy</a>
            </li>
            <li>
              <a href="/returns">Returns & Exchanges</a>
            </li>
            <li>
              <a href="/size-guide">Frame Size Guide</a>
            </li>
            <li>
              <a href="/care-instructions">Lens Care</a>
            </li>
          </ul>
        </div>

        {/* Contact & Newsletter */}
        <div className="footer-column contact-column">
          <h4 className="footer-title">Stay Connected</h4>

          <div className="contact-info">
            <div className="contact-item">
              <MdLocationOn className="contact-icon" />
              <span>123 GS Road, Guwahati, Assam 781001</span>
            </div>
            <div className="contact-item">
              <MdPhone className="contact-icon" />
              <span>+91 98765 43210</span>
            </div>
            <div className="contact-item">
              <MdEmail className="contact-icon" />
              <span>support@lensifey.com</span>
            </div>
          </div>

          <div className="newsletter">
            <h5>Join Our Newsletter</h5>
            <p>Get latest offers on eyewear</p>
            <form className="newsletter-form">
              <input
                type="email"
                placeholder="Your email address"
                className="newsletter-input"
                required
              />
              <button type="submit" className="newsletter-button">
                <FiSend />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p className="copyright">
            &copy; {new Date().getFullYear()} Lensifey. All rights reserved.
          </p>

          <div className="legal-links">
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/sitemap">Sitemap</a>
          </div>

          <div className="social-links">
            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="#" aria-label="Pinterest">
              <FaPinterest />
            </a>
            <a href="#" aria-label="YouTube">
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
