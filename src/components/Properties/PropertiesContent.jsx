import React, { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faHeart,
  faBed,
  faBath,
  faRulerCombined,
  faLocationDot,
  faMagnifyingGlass,
  faGrip,
  faList,
  faSliders,
  faRotateLeft,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

import { properties } from "../../data/properties";
import "../../styles/propertiesContent.css";

const initialFilters = {
  propertyTypes: [],
  location: "All Locations",
  minPrice: "",
  maxPrice: "",
  bedrooms: "Any",
};

const PropertiesContent = () => {
  const [filters, setFilters] = useState(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid");
  const [favorites, setFavorites] = useState([]);

  const [showFilters, setShowFilters] = useState(true);

  // Get numeric price from formatted price string
  const getPrice = (price) => {
    return Number(String(price).replace(/[^\d]/g, "")) || 0;
  };

  // Extract unique locations
  const locations = [
    "All Locations",
    ...new Set(properties.map((property) => property.location)),
  ];

  // Filter properties
  const filteredProperties = useMemo(() => {
    let result = properties.filter((property) => {
      const price = getPrice(property.price);

      const matchesType =
        appliedFilters.propertyTypes.length === 0 ||
        appliedFilters.propertyTypes.some(
          (type) => type.toLowerCase() === property.propertyType?.toLowerCase(),
        );

      const matchesLocation =
        appliedFilters.location === "All Locations" ||
        property.location === appliedFilters.location;

      const matchesMinPrice =
        !appliedFilters.minPrice || price >= Number(appliedFilters.minPrice);

      const matchesMaxPrice =
        !appliedFilters.maxPrice || price <= Number(appliedFilters.maxPrice);

      const matchesBedrooms =
        appliedFilters.bedrooms === "Any" ||
        Number(property.beds) >= Number(appliedFilters.bedrooms);

      const matchesSearch =
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.toLowerCase().includes(searchTerm.toLowerCase());

      return (
        matchesType &&
        matchesLocation &&
        matchesMinPrice &&
        matchesMaxPrice &&
        matchesBedrooms &&
        matchesSearch
      );
    });

    // Sorting
    if (sortBy === "low-high") {
      result.sort((a, b) => getPrice(a.price) - getPrice(b.price));
    } else if (sortBy === "high-low") {
      result.sort((a, b) => getPrice(b.price) - getPrice(a.price));
    } else if (sortBy === "name") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      result.sort((a, b) => b.id - a.id);
    }

    return result;
  }, [appliedFilters, searchTerm, sortBy]);

  // Update filter values
  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Property type checkbox
  const handlePropertyType = (type) => {
    setFilters((prev) => ({
      ...prev,
      propertyTypes: prev.propertyTypes.includes(type)
        ? prev.propertyTypes.filter((item) => item !== type)
        : [...prev.propertyTypes, type],
    }));
  };

  // Apply filters
  const applyFilters = () => {
    setAppliedFilters({ ...filters });
  };

  // Reset filters
  const resetFilters = () => {
    setFilters(initialFilters);
    setAppliedFilters(initialFilters);
    setSearchTerm("");
  };

  // Toggle favourite
  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section className="properties-content-section">
      <div className="container-fluid px-lg-4">
        <div className="row g-4">
          {/* LEFT FILTER SIDEBAR */}

          {showFilters && (
            <div className="col-lg-3 col-xl-3">
              <aside className="property-filters">
                <div className="filter-header">
                  <h5>
                    <FontAwesomeIcon icon={faSliders} />
                    Filter Properties
                  </h5>

                  <button
                    className="filter-close"
                    onClick={() => setShowFilters(false)}
                    aria-label="Close filters"
                  >
                    <FontAwesomeIcon icon={faXmark} />
                  </button>
                </div>

                {/* PROPERTY TYPE */}

                <div className="filter-group">
                  <h6>Property Type</h6>

                  {["Apartment", "Villa", "House", "Commercial"].map((type) => (
                    <label className="filter-checkbox" key={type}>
                      <input
                        type="checkbox"
                        checked={filters.propertyTypes.includes(type)}
                        onChange={() => handlePropertyType(type)}
                      />
                      <span>{type}</span>
                    </label>
                  ))}
                </div>

                {/* LOCATION */}

                <div className="filter-group">
                  <h6>Location</h6>

                  <select
                    className="filter-select"
                    value={filters.location}
                    onChange={(e) =>
                      handleFilterChange("location", e.target.value)
                    }
                  >
                    {locations.map((location) => (
                      <option key={location} value={location}>
                        {location}
                      </option>
                    ))}
                  </select>
                </div>

                {/* PRICE RANGE */}

                <div className="filter-group">
                  <h6>Price Range</h6>

                  <div className="price-inputs">
                    <div>
                      <label>Min Price (₹)</label>
                      <input
                        type="number"
                        placeholder="Minimum"
                        value={filters.minPrice}
                        onChange={(e) =>
                          handleFilterChange("minPrice", e.target.value)
                        }
                      />
                    </div>

                    <div>
                      <label>Max Price (₹)</label>
                      <input
                        type="number"
                        placeholder="Maximum"
                        value={filters.maxPrice}
                        onChange={(e) =>
                          handleFilterChange("maxPrice", e.target.value)
                        }
                      />
                    </div>
                  </div>
                </div>

                {/* BEDROOMS */}

                <div className="filter-group">
                  <h6>Bedrooms</h6>

                  <select
                    className="filter-select"
                    value={filters.bedrooms}
                    onChange={(e) =>
                      handleFilterChange("bedrooms", e.target.value)
                    }
                  >
                    <option value="Any">Any</option>
                    <option value="1">1+ Bedrooms</option>
                    <option value="2">2+ Bedrooms</option>
                    <option value="3">3+ Bedrooms</option>
                    <option value="4">4+ Bedrooms</option>
                    <option value="5">5+ Bedrooms</option>
                  </select>
                </div>

                {/* BUTTONS */}

                <button className="apply-filter-btn" onClick={applyFilters}>
                  Apply Filters
                </button>

                <button className="reset-filter-btn" onClick={resetFilters}>
                  <FontAwesomeIcon icon={faRotateLeft} />
                  Reset Filters
                </button>
              </aside>
            </div>
          )}

          {/* RIGHT PROPERTY LISTING */}

          <div className={showFilters ? "col-lg-9 col-xl-9" : "col-12"}>
            <div className="property-results">
              {/* TOP TOOLBAR */}

              <div className="property-toolbar">
                <div className="toolbar-left">
                  {!showFilters && (
                    <button
                      className="show-filter-btn"
                      onClick={() => setShowFilters(true)}
                    >
                      <FontAwesomeIcon icon={faSliders} />
                      Filters
                    </button>
                  )}

                  <div className="property-search">
                    <FontAwesomeIcon icon={faMagnifyingGlass} />

                    <input
                      type="text"
                      placeholder="Search properties..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>

                <div className="toolbar-right">
                  <div className="sort-box">
                    <label>Sort by:</label>

                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                    >
                      <option value="newest">Newest First</option>
                      <option value="low-high">Price: Low to High</option>
                      <option value="high-low">Price: High to Low</option>
                      <option value="name">Name: A to Z</option>
                    </select>
                  </div>

                  <div className="view-toggle">
                    <button
                      className={viewMode === "grid" ? "active" : ""}
                      onClick={() => setViewMode("grid")}
                      aria-label="Grid view"
                    >
                      <FontAwesomeIcon icon={faGrip} />
                    </button>

                    <button
                      className={viewMode === "list" ? "active" : ""}
                      onClick={() => setViewMode("list")}
                      aria-label="List view"
                    >
                      <FontAwesomeIcon icon={faList} />
                    </button>
                  </div>
                </div>
              </div>

              {/* RESULTS COUNT */}

              <div className="property-results-heading">
                <div>
                  <h5>Available Properties</h5>
                  <p>Showing {filteredProperties.length} properties</p>
                </div>
              </div>

              {/* PROPERTY CARDS */}

              {filteredProperties.length > 0 ? (
                <div className={`property-grid ${viewMode}`}>
                  {filteredProperties.map((property) => (
                    <div className="property-card" key={property.id}>
                      {/* IMAGE */}

                      <div className="property-card-image">
                        <img src={property.image} alt={property.title} />

                        <span className="property-type-badge">
                          {property.type}
                        </span>

                        <button
                          className={`favorite-btn ${
                            favorites.includes(property.id) ? "favorited" : ""
                          }`}
                          onClick={() => toggleFavorite(property.id)}
                          aria-label="Add to favorites"
                        >
                          <FontAwesomeIcon icon={faHeart} />
                        </button>
                      </div>

                      {/* DETAILS */}

                      <div className="property-card-body">
                        <h5>{property.title}</h5>

                        <p className="property-location">
                          <FontAwesomeIcon icon={faLocationDot} />
                          {property.location}
                        </p>

                        <h4 className="property-price">{property.price}</h4>

                        <div className="property-card-features">
                          <span>
                            <FontAwesomeIcon icon={faBed} />
                            {property.beds ?? "-"} Beds
                          </span>

                          <span>
                            <FontAwesomeIcon icon={faBath} />
                            {property.baths ?? "-"} Baths
                          </span>

                          <span>
                            <FontAwesomeIcon icon={faRulerCombined} />
                            {property.area}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-properties">
                  <h4>No Properties Found</h4>
                  <p>
                    Try changing your filters or search for another property.
                  </p>

                  <button onClick={resetFilters}>Clear All Filters</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PropertiesContent;
