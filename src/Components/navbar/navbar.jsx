import React from "react";
import "./navbar.css";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <>
      <nav className='navbar'>
            <img src="src\assets\tour_gennie_logo.png" alt="Jharkhand tourism" className='tourgennie-logo' />
            <ul className='navbar-contents'>
                <li><Link to = "/">Home</Link> </li>
                <li><Link to = "/destinations">Destinations</Link></li>
                <li><Link to ="/shop">Shop</Link></li>
                <li><Link to = "/aboutus">About Us</Link></li>
                <li><Link to = "/contactus">Contact Us</Link></li>
            
            </ul>
            <div className="search-section">
            <FaSearch className="text-xl" />
            <input placeholder="search" className="search-bar"></input>
            </div>
            <div className="signin-up-section">
            <button className="Sign-button">Sign in</button>
            <button className="Sign-button">Sign up</button>
            </div>
           
    </nav>
     
    </>
  );
}
