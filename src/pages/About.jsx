import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/about.css";

import aboutImage from "../assets/home/hero_house.jpg";

const About = () => {
  return (
    <>
      <div className="about-page">
        {/* ABOUT HERO SECTION */}
        <section className="about-hero">
          <div className="about-hero-content">
            <span className="about-tag">ABOUT ASHOKA SPACES</span>

            <h1>
              Building Better <br />
              <span>Living Spaces</span> For You
            </h1>

            <p>
              We help you find more than just a property. We help you discover a
              place where your dreams, comfort and future come together.
            </p>

            <a href="/properties" className="about-btn">
              Explore Properties →
            </a>
          </div>

          <div className="about-hero-image">
            <img src={aboutImage} alt="Beautiful modern property" />

            <div className="about-image-card">
              <h3>10+</h3>
              <p>Years of Trust & Excellence</p>
            </div>
          </div>
        </section>

        {/* OUR STORY SECTION */}
        <section className="our-story">
          <div className="story-image">
            <img src={aboutImage} alt="Ashoka Spaces Property" />

            <div className="story-experience">
              <h2>100%</h2>
              <p>Customer Commitment</p>
            </div>
          </div>

          <div className="story-content">
            <span className="about-tag">OUR STORY</span>

            <h2>
              More Than Properties, <br />
              We Build <span>Relationships.</span>
            </h2>

            <p>
              At Ashoka Spaces, we believe that a home is more than just a
              property. It is a place where life happens, memories are created
              and dreams become reality.
            </p>

            <p>
              Our mission is to help you find the perfect space, whether you're
              buying, selling or renting. We focus on understanding your needs
              and making your real estate journey simple and stress-free.
            </p>

            <p>
              With a commitment to trust, transparency and exceptional service,
              we make every property experience meaningful.
            </p>

            <a href="/contact" className="about-btn">
              Get In Touch →
            </a>
          </div>
        </section>

        {/* WHY CHOOSE US SECTION - ADDITIONAL SECTION */}
        <section className="why-choose-us">
          <div className="about-section-heading">
            <span className="about-tag">WHY ASHOKA SPACES</span>

            <h2>
              Why Choose <span>Us?</span>
            </h2>

            <p>Your property journey deserves the right people by your side.</p>
          </div>

          <div className="choose-cards">
            <div className="choose-card">
              <div className="choose-icon">🏡</div>
              <h3>Quality Properties</h3>
              <p>
                Carefully selected properties that match your lifestyle, needs
                and budget.
              </p>
            </div>

            <div className="choose-card">
              <div className="choose-icon">🤝</div>
              <h3>Trusted Guidance</h3>
              <p>
                Get honest advice and professional assistance throughout your
                property journey.
              </p>
            </div>

            <div className="choose-card">
              <div className="choose-icon">🔒</div>
              <h3>Safe & Transparent</h3>
              <p>
                We believe in clear communication and a transparent property
                experience.
              </p>
            </div>

            <div className="choose-card">
              <div className="choose-icon">💬</div>
              <h3>Dedicated Support</h3>
              <p>
                Our team is always ready to help you make confident property
                decisions.
              </p>
            </div>
          </div>
        </section>

        {/* OUR VALUES SECTION */}
        <section className="our-values">
          <div className="values-content">
            <span className="about-tag">WHAT WE BELIEVE IN</span>

            <h2>
              Our Values, <span>Our Promise.</span>
            </h2>

            <p>
              Everything we do is guided by our commitment to creating better
              property experiences.
            </p>
          </div>

          <div className="values-grid">
            <div className="value-item">
              <span>01</span>
              <h3>Trust</h3>
              <p>Building relationships through honesty and reliability.</p>
            </div>

            <div className="value-item">
              <span>02</span>
              <h3>Transparency</h3>
              <p>Keeping every step clear, simple and straightforward.</p>
            </div>

            <div className="value-item">
              <span>03</span>
              <h3>Commitment</h3>
              <p>Putting our customers and their needs first.</p>
            </div>

            <div className="value-item">
              <span>04</span>
              <h3>Excellence</h3>
              <p>Delivering quality service at every opportunity.</p>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="about-cta">
          <div>
            <span>YOUR DREAM HOME IS CLOSER THAN YOU THINK</span>

            <h2>
              Ready to Find Your <br />
              Perfect Space?
            </h2>

            <p>
              Let's help you discover a property you'll love to call your own.
            </p>

            <a href="/properties" className="about-cta-btn">
              Explore Properties →
            </a>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
