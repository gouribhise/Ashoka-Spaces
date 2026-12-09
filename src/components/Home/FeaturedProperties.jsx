import React, { useState } from "react";
import { Link } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faHeart,
  faLocationDot,
  faBed,
  faBath,
  faRulerCombined,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

import "../../styles/featuredproperties.css";
import apartment from '../../assets/home/category_apartments.jpg'
import villa from '../../assets/home/category_villas.jpg'
import house from '../../assets/home/category_houses.jpg'
import commercial from '../../assets/home/category_commercial.jpg'
const properties = [
  {
    id: 1,
    title: "Modern Apartment",
    location: "Pune, Maharashtra",
    price: "₹85,00,000",
    type: "For Sale",
    beds: 3,
    baths: 2,
    area: "1,250 sq ft",
    image:apartment

  },
  {
    id: 2,
    title: "Luxury Villa",
    location: "Mumbai, Maharashtra",
    price: "₹75,000",
    suffix: "/ month",
    type: "For Rent",
    beds: 4,
    baths: 3,
    area: "2,500 sq ft",
    image: villa
  },
  {
    id: 3,
    title: "Spacious Flat",
    location: "Bengaluru, Karnataka",
    price: "₹1,20,00,000",
    type: "For Sale",
    beds: 3,
    baths: 2,
    area: "1,800 sq ft",
    image:commercial
  },
  {
    id: 4,
    title: "Family Home",
    location: "Delhi, NCR",
    price: "₹95,00,000",
    type: "For Sale",
    beds: 4,
    baths: 3,
    area: "2,200 sq ft",
    image: house
  },
];

const FeaturedProperties = () => {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <section className="featured-section">

      <div className="container">

        {/* Section Heading */}
        <div className="featured-header">

          <div>
            <span className="section-line"></span>

            <h2>Featured Properties</h2>

            <p>
              Discover our handpicked properties
            </p>
          </div>

          <Link to="/properties" className="view-all-btn">
            View All
            <FontAwesomeIcon icon={faArrowRight} />
          </Link>

        </div>

        {/* Property Cards */}
        <div className="row g-4">

          {properties.map((property) => (

            <div
              className="col-lg-3 col-md-6 col-sm-6"
              key={property.id}
            >

              <div className="property-card">

                {/* Property Image */}
                <div className="property-image">

                  <Link to={`/properties/${property.id}`}>
                    <img
                      src={property.image}
                      alt={property.title}
                    />
                  </Link>

                  {/* Property Type */}
                  <span className="property-badge">
                    {property.type}
                  </span>

                  {/* Favorite Button */}
                  <button
                    className={`favorite-btn ${
                      favorites.includes(property.id)
                        ? "active"
                        : ""
                    }`}
                    onClick={() => toggleFavorite(property.id)}
                    aria-label="Add to favorites"
                  >
                    <FontAwesomeIcon icon={faHeart} />
                  </button>

                </div>

                {/* Property Information */}
                <div className="property-info">

                  <Link
                    to={`/properties/${property.id}`}
                    className="property-title"
                  >
                    {property.title}
                  </Link>

                  <div className="property-location">
                    <FontAwesomeIcon icon={faLocationDot} />
                    <span>{property.location}</span>
                  </div>

                  <div className="property-price">
                    {property.price}

                    {property.suffix && (
                      <span>{property.suffix}</span>
                    )}
                  </div>

                  {/* Property Details */}
                  <div className="property-details">

                    <div>
                      <FontAwesomeIcon icon={faBed} />
                      <span>{property.beds}</span>
                    </div>

                    <div>
                      <FontAwesomeIcon icon={faBath} />
                      <span>{property.baths}</span>
                    </div>

                    <div>
                      <FontAwesomeIcon icon={faRulerCombined} />
                      <span>{property.area}</span>
                    </div>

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

export default FeaturedProperties;
 
