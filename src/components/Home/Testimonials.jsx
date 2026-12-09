import React from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faStar, faQuoteLeft } from "@fortawesome/free-solid-svg-icons";

import "../../styles/testimonials.css";
import client1 from "../../assets/clients/client1.jpg";
import client2 from "../../assets/clients/client2.jpg";
import client3 from "../../assets/clients/client3.jpg";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    location: "Pune, Maharashtra",
    image: client1,
    review:
      "Ashoka Spaces made finding our dream home so much easier. The entire process was smooth, transparent and stress-free. Highly recommended!",
  },
  {
    id: 2,
    name: "Priya Patel",
    location: "Mumbai, Maharashtra",
    image: client2,
    review:
      "Excellent service and great support throughout the property search. The team understood our requirements and helped us find exactly what we needed.",
  },
  {
    id: 3,
    name: "Amit Deshmukh",
    location: "Nashik, Maharashtra",
    image: client3,
    review:
      "Professional, friendly and trustworthy service. I really appreciated the clear communication and guidance at every step of the process.",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="container">
        {/* Section Heading */}
        <div className="testimonials-header">
          <span className="testimonials-line"></span>

          <h2>What Our Clients Say</h2>

          <p>Real experiences from people who found their perfect space.</p>
        </div>

        {/* Testimonial Cards */}
        <div className="row g-4">
          {testimonials.map((client) => (
            <div className="col-lg-4 col-md-6" key={client.id}>
              <div className="testimonial-card">
                {/* Quote Icon */}
                <div className="testimonial-quote">
                  <FontAwesomeIcon icon={faQuoteLeft} />
                </div>

                {/* Review */}
                <p className="testimonial-review">"{client.review}"</p>

                {/* Star Rating */}
                <div className="testimonial-stars">
                  {[...Array(5)].map((_, index) => (
                    <FontAwesomeIcon icon={faStar} key={index} />
                  ))}
                </div>

                {/* Customer Details */}
                <div className="testimonial-client">
                  <img src={client.image} alt={client.name} />

                  <div>
                    <h5>{client.name}</h5>
                    <span>{client.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
