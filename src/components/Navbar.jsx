import React from 'react';
import { NavLink,Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
 import { faHouse, faBars } from '@fortawesome/free-solid-svg-icons';
 import '../styles/navbar.css'
const Navbar=()=>{
    const navLinks=[
        {name:'Home',path:'/'},
        {name:'Properties',path:'/properties'},
        {name:'About',path:'/about'},
        {name:'Contact',path:'/contact'}
    ];

    return (
        <nav className='navbar navbar-expand-lg ashoka-navbar sticky-top'>
            <div className='container-fluid'>
                <Link className='navbar-brand ashoka-brand' to="/">
                <div className='brand-icon'>
                    <FontAwesomeIcon icon={faHouse}/>
                </div>

                <div className='brand-text'>
                    <span className='brand-name'>Ashoka Spaces</span>
                    <span className='brand-tagline'>Find your perfect space</span>
                </div>
                </Link>

                <button className='navbar-toggler'
                type='button'
                data-bs-toggle="collapse"
                data-bs-target="#ashokaNavbar"
                aria-controls="ashokaNavbar"
                aria-expanded="false"
                aria-label="Toggle navigation"
                >
                    <FontAwesomeIcon icon={faBars}/>
                </button>

                <div className='collapse navbar-collapse' id='ashokaNavbar'>
                    <ul className='navbar-nav ms-auto align-items-lg-center'>
                        {navLinks.map((link)=>(

                            <li className='nav-item' key={link.name}>
                                <NavLink
                                to={link.path}
                                end={link.path==='/'}
                                className={({isActive})=>
                                `nav-link ${isActive?'active':''}`}>
                                    {link.name}
                                </NavLink>
                            </li>
                        ))}

                        <li className='nav-item ms-lg-4 mt-3 mt-lg-0'>
                            <Link to="/list-property" className='list-property-btn'>
                            List Property
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar;