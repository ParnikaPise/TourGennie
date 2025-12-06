import React from "react";
import "./footer.css";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <div className="footer">
        <ul className="section">
          <li ><img src="src\assets\tour_gennie_logo.png" alt=""  className="tourgennie-logo"/></li>
          <li className="section-subtitle">
            {" "}
            Your AI-powered guide to the heart of India.
          </li>
        </ul>
        <ul className="section">
          <li className="section-title">Quick Links</li>
          <li className="section-subtitle"> About us</li>
          <li className="section-subtitle"> Contact us</li>
          <li className="section-subtitle"> Privacy Policy</li>
          <li className="section-subtitle"> Terms of Service</li>
        </ul>
        <ul className="section">
          <li className="section-title">Explore</li>
          <li className="section-subtitle"> Destinations</li>
          <li className="section-subtitle"> Plan your Trip</li>
          <li className="section-subtitle"> Chatbot Assitant</li>
          <li className="section-subtitle">Shop</li>
        </ul>
        <ul className="section">
          <li className="section-title">Follow Us</li>
          <div className="social-logos">
            <FaFacebook className="icon" />
            <FaTwitter className="icon" />
            <FaInstagram className="icon" />
          </div>
        </ul>
      </div>
      <h1 className="copyright">
        {" "}
        © 2024 Jharkhand TourGennie. All rights reserved.
      </h1>
    </>
  );
}
