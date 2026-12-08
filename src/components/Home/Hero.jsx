import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMagnifyingGlass,
  faHouse,
  faShieldHalved,
  faHeadset,
} from "@fortawesome/free-solid-svg-icons";

import '../../styles/hero.css'
const Hero=()=>{
    const navigate=useNavigate();
    const [filters,setFilters]=useState({
        type:"",
        location:"",
        price:""
    });
    
    const handleChange=(e)=>{
        setFilters({
            ...filters,
            [e.target.name]:e.target.value,
        });
    };

    const handleSearch=(e)=>{
        e.preventDefault()

        const query=new URLSearchParams();
         Object.entries(filters).forEach(([key, value]) => {
      if (value) query.append(key, value);
    });

    navigate(`/properties?${query.toString()}`);
    }
    return(
        <section className='hero-section'>
            
            <div className='hero-background'>
            <div className='hero-overlay'></div>

            <div className='container hero-container'>
                <div className='hero-content'>
                    <h1>
                        Find Your <br/>
                        <span>Perfect Space</span>
                    </h1>

                    <p>
                        Buy, Sell or Rent Properties With Ease.
                    </p>

                    {/* search */}

                    <form className='hero-search' onSubmit={handleSearch}>
                        {/* type */}
                        <select 
                        name="type"
                        value={filters.type}
                        onChange={handleChange}>
                            <option value="">All Types</option>
                            <option value="Apartment">Apartment</option>
                            <option value="Villa">Villa</option>
                            <option value="House">House</option>
                            <option value="Commercial">Commercial</option>
                        </select>

                        {/* price */}
                         <select
                              name="price"
                              value={filters.price}
                              onChange={handleChange}
                         >
                        <option value="">Any Price</option>
                <option value="5000000">Below ₹50 Lakh</option>
                <option value="10000000">Below ₹1 Crore</option>
                <option value="20000000">Below ₹2 Crore</option>
              </select>

              <button type="submit" className="hero-search-btn">
                <FontAwesomeIcon icon={faMagnifyingGlass} />
                <span>Search</span>
              </button>
                    </form>
                </div>
            </div>
            </div>

            {/* features */}

            <div className='hero-features container'>
                <div className='hero-feature'>
                    <FontAwesomeIcon icon={faHouse}/>
                    <div>
                        <h6>Verified Listings</h6>
                        <p>Trusted Properties</p>
                    </div>
                </div>

                  <div className="hero-feature">
          <FontAwesomeIcon icon={faShieldHalved} />

          <div>
            <h6>Secure & Safe</h6>
            <p>Your Data, Our Priority</p>
          </div>
        </div>

         <div className="hero-feature">
          <FontAwesomeIcon icon={faHeadset} />

          <div>
            <h6>Expert Support</h6>
            <p>Always Here</p>
          </div>
        </div>
            </div>
        </section>
    )
}
export default Hero;