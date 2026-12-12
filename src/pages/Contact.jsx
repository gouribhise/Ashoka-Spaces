import React, { useState } from "react";
import "../styles/contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = "hello@ashokaspaces.com";

    const mailSubject = encodeURIComponent(formData.subject);
    const mailBody = encodeURIComponent(
      `Name: ${formData.name}\n
Email: ${formData.email}\n
Phone: ${formData.phone}\n
Message: ${formData.message}`,
    );

    window.location.href = `mailto:${email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <div className="contact-page">
      {/* HERO SECTION */}

      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-tag">CONTACT US</span>

          <h1>
            Let's Start a <span>Conversation.</span>
          </h1>

          <p>
            Have questions about buying, selling or renting a property? We're
            here to help you find your perfect space.
          </p>

          <div className="contact-breadcrumb">
            Home <span>/</span> Contact Us
          </div>
        </div>

        <div className="contact-hero-decoration">
          <div className="contact-house-icon">⌂</div>
          <div className="contact-decoration-circle"></div>
        </div>
      </section>

      {/* CONTACT MAIN SECTION */}

      <section className="contact-main">
        {/* LEFT CONTACT INFORMATION */}

        <div className="contact-info">
          <span className="contact-tag">GET IN TOUCH</span>

          <h2>
            We'd Love to <span>Hear From You!</span>
          </h2>

          <p className="contact-info-description">
            Whether you're looking for your dream home or need assistance with a
            property, our team is just a message away.
          </p>

          <div className="contact-info-list">
            <div className="contact-info-item">
              <div className="contact-info-icon">☎</div>

              <div>
                <h4>Call Us</h4>
                <p>+91 98765 43210</p>
                <small>Monday - Saturday, 9 AM - 6 PM</small>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">✉</div>

              <div>
                <h4>Email Us</h4>
                <p>hello@ashokaspaces.com</p>
                <small>We'll respond as soon as possible.</small>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">⌖</div>

              <div>
                <h4>Visit Our Office</h4>
                <p>123 Real Estate Park, Pune</p>
                <small>Maharashtra, India - 411001</small>
              </div>
            </div>
          </div>

          {/* SOCIAL MEDIA */}

          <div className="contact-social">
            <h4>Follow Us</h4>

            <div className="contact-social-links">
              <a href="#" aria-label="Facebook">
                f
              </a>
              <a href="#" aria-label="Instagram">
                ◎
              </a>
              <a href="#" aria-label="LinkedIn">
                in
              </a>
              <a href="#" aria-label="YouTube">
                ▶
              </a>
            </div>
          </div>
        </div>

        {/* CONTACT FORM */}

        <div className="contact-form-wrapper">
          <div className="contact-form-heading">
            <h2>Send Us a Message</h2>
            <p>Fill out the form below and we'll get back to you.</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="contact-form-group">
                <label>Your Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-form-row">
              <div className="contact-form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-form-group">
                <label>Subject *</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Subject</option>
                  <option value="Buying a Property">Buying a Property</option>
                  <option value="Selling a Property">Selling a Property</option>
                  <option value="Renting a Property">Renting a Property</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="contact-form-group">
              <label>Your Message *</label>

              <textarea
                name="message"
                rows="5"
                placeholder="Tell us how we can help you..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-submit-btn">
              Send Message <span>→</span>
            </button>

            <p className="contact-form-note">
              We respect your privacy. Your information is safe with us.
            </p>
          </form>
        </div>
      </section>

      {/* WHY CONTACT US SECTION */}

      <section className="contact-benefits">
        <div className="contact-section-heading">
          <span className="contact-tag">WHY CONNECT WITH US</span>

          <h2>
            We're Here to Make Things <span>Easier.</span>
          </h2>

          <p>Experience a smoother and more confident property journey.</p>
        </div>

        <div className="contact-benefit-grid">
          <div className="contact-benefit-card">
            <div className="benefit-icon">⚡</div>
            <h3>Quick Responses</h3>
            <p>
              We value your time and aim to respond to your queries as quickly
              as possible.
            </p>
          </div>

          <div className="contact-benefit-card">
            <div className="benefit-icon">🤝</div>
            <h3>Personal Assistance</h3>
            <p>
              Get guidance and support based on your property requirements and
              preferences.
            </p>
          </div>

          <div className="contact-benefit-card">
            <div className="benefit-icon">🏡</div>
            <h3>Right Property</h3>
            <p>
              Let us help you explore properties that match your lifestyle and
              budget.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}

      <section className="contact-faq">
        <div className="contact-section-heading">
          <span className="contact-tag">HAVE QUESTIONS?</span>

          <h2>
            Frequently Asked <span>Questions</span>
          </h2>
        </div>

        <div className="contact-faq-list">
          <details>
            <summary>How can I schedule a property visit?</summary>
            <p>
              Contact us through the form, phone or email. Our team will help
              arrange a convenient property visit.
            </p>
          </details>

          <details>
            <summary>Can you help me find properties within my budget?</summary>
            <p>
              Yes! Share your preferred location, property type and budget with
              us. We'll help you explore suitable options.
            </p>
          </details>

          <details>
            <summary>Do you help with buying and renting properties?</summary>
            <p>
              Yes, you can contact us for assistance with buying, selling and
              renting properties.
            </p>
          </details>

          <details>
            <summary>How can I list my property on Ashoka Spaces?</summary>
            <p>
              Visit our List Property page and submit your property details. Our
              team can assist you with the next steps.
            </p>
          </details>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="contact-final-cta">
        <h2>Let's Find Your Perfect Space Together!</h2>

        <p>Your dream home could be just one conversation away.</p>

        <a href="/properties">Explore Properties →</a>
      </section>
    </div>
  );
};

export default Contact;
