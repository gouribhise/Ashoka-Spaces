import React from "react";
import { Link } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faHouse,
  faHandshake,
  faHeadset,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import "../../styles/aboutsection.css";
import villa from "../../assets/home/category_villas.jpg";

const AboutSection = () => {
  const highlights = [
    {
      icon: faHouse,
      title: "Trusted by",
      subtitle: "Thousands",
    },
    {
      icon: faHandshake,
      title: "Transparent",
      subtitle: "Processes",
    },
    {
      icon: faHeadset,
      title: "Dedicated",
      subtitle: "Support",
    },
  ];

  return (
    <section className="about-section">
      <div className="container">
        <div className="row align-items-center g-4">
          {/* Left: Property Image */}
          <div className="col-lg-5 col-md-6">
            <div className="about-image-wrapper">
              <img
                src={villa}
                alt="Luxury modern property by Ashoka Spaces"
                className="about-property-image"
              />
            </div>
          </div>

          {/* Middle: About Content */}
          <div className="col-lg-5 col-md-6">
            <div className="about-content">
              <span className="about-section-line"></span>

              <h2>About Ashoka Spaces</h2>

              <h5>Building better living spaces for you</h5>

              <p>
                At Ashoka Spaces, we believe that a home is more than just a
                property – it's a place where life happens. Our mission is to
                help you find the perfect space, whether you're buying, selling
                or renting.
              </p>

              <p>
                With a commitment to trust, transparency and exceptional
                service, we make your real estate journey smooth and
                stress-free.
              </p>

              <Link to="/about" className="about-learn-btn">
                Learn More
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </div>
          </div>

          {/* Right: Trust Highlights */}
          <div className="col-lg-2 col-md-12">
            <div className="about-highlights">
              {highlights.map((item, index) => (
                <div className="about-highlight" key={index}>
                  <div className="about-highlight-icon">
                    <FontAwesomeIcon icon={item.icon} />
                  </div>

                  <div className="about-highlight-text">
                    <h6>{item.title}</h6>
                    <h6>{item.subtitle}</h6>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
