import React from "react";
import { Link } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faHouse,
  faPhone,
  faEnvelope,
  faLocationDot,
  faGlobe,
  faCamera,
  faBriefcase,
  faCirclePlay,
} from "@fortawesome/free-solid-svg-icons";

import "../styles/footer.css";

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container-fluid footer-container">
        <div className="row footer-main">
          {/* Brand */}
          <div className="col-lg-3 col-md-6 footer-brand">
            <Link to="/" className="footer-logo">
              <div className="footer-logo-icon">
                <FontAwesomeIcon icon={faHouse} />
              </div>

              <div>
                <h3>Ashoka Spaces</h3>
                <span>Find Your Perfect Space</span>
              </div>
            </Link>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 footer-column">
            <h5>Quick Links</h5>

            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/properties">Properties</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-6 footer-column">
            <h5>Contact Us</h5>

            <ul className="footer-contact">
              <li>
                <FontAwesomeIcon icon={faPhone} />
                <a href="tel:+919876543210">+91 98765 43210</a>
              </li>

              <li>
                <FontAwesomeIcon icon={faEnvelope} />
                <a href="mailto:hello@ashokaspaces.com">
                  hello@ashokaspaces.com
                </a>
              </li>

              <li>
                <FontAwesomeIcon icon={faLocationDot} />
                <span>Pune, Maharashtra</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="col-lg-2 col-md-6 footer-column">
            <h5>Follow Us</h5>

            <div className="footer-social">
              <a href="https://facebook.com" aria-label="Facebook">
                <FontAwesomeIcon icon={faGlobe} />
              </a>

              <a href="https://instagram.com" aria-label="Instagram">
                <FontAwesomeIcon icon={faCamera} />c{" "}
              </a>

              <a href="https://linkedin.com" aria-label="LinkedIn">
                <FontAwesomeIcon icon={faBriefcase} />
              </a>

              <a href="https://youtube.com" aria-label="YouTube">
                <FontAwesomeIcon icon={faCirclePlay} />
              </a>
            </div>
          </div>

          {/* Tagline */}
          <div className="col-lg-2 footer-tagline">
            <h3>
              Your Dream Home
              <br />
              is Just a Click Away!
            </h3>

            <span></span>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Ashoka Spaces. All Rights Reserved.
          </p>

          <div className="footer-legal-links">
            <Link to="/privacy-policy">Privacy Policy</Link>

            <span>|</span>

            <Link to="/terms">Terms & Conditions</Link>

            <span>|</span>

            <Link to="/sitemap">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
