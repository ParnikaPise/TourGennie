import React from "react";
import Navbar from "../../Components/navbar/navbar";
import "./homepage.css";
import Homepage_card from "../../Components/homepagecard/homepage_card";
import { HiOutlineSparkles, HiOutlineUsers } from "react-icons/hi";
import { RiRobot2Line } from "react-icons/ri";
import { TbMessageChatbot } from "react-icons/tb";
import { PiRobotLight } from "react-icons/pi";
import { FaRobot } from "react-icons/fa";
import { LuBot } from "react-icons/lu";
import Footer from "../../Components/footer/footer";
export default function Homepage() {
  return (
    <div className="homepage">
      <Navbar />
      {/* hero section */}
      <div className="hero-section-outer">
        <div className="hero-section-inner-first">
          <h1 className="hero-section-heading">Jharkhand TourGenie</h1>
          <h2 className="hero-section-tagline">
            
            Your AI-powered guide to the heart of India.
          </h2>
        </div>
        <div className="hero-section-inner-second">
          <button className="hero-button">Start Planning</button>
          <button className="hero-button">Explore Destinations</button>
        </div>
      </div>

      {/* discover jharkhand  */}
      <div className="jharkhand-info-section">
        <h1 className="jharkhand-info-header">Discover Jharkhand</h1>
        <h3 className="jharkhand-info">
          A land blessed with untouched natural beauty, cascading waterfalls,
          sacred temples, and vibrant tribal traditions. Every corner reflects a
          unique blend of culture, heritage, and centuries-old stories waiting
          to be explored. From forested hills to serene valleys, Jharkhand
          offers an experience that feels raw, real, and deeply soulful. Step
          into a journey where nature, history, and culture come alive in the
          most unforgettable way.
        </h3>
      </div>

      {/* why exxplore jharkhand  */}

      <div className="jharkhand-explore-section">
        <h1 className="jharkhand-explore-tagline">Why Explore With Us ?</h1>
        <h2 className="jharkhand-explore-answer">
          Jharkhand is one of India’s most underrated travel destinations, known
          for its stunning waterfalls, dense forests, wildlife sanctuaries, and
          vibrant tribal culture. From popular attractions like Hundru Falls,
          Netarhat, and Betla National Park to hidden natural gems, the state
          offers unforgettable experiences for every traveler. Its rich
          heritage, peaceful landscapes, adventure opportunities, and
          eco-friendly tourism make Jharkhand a perfect getaway for nature
          lovers and culture seekers. Explore Jharkhand to discover authentic
          beauty, untouched locations, and a travel experience that truly stands
          apart.
        </h2>
      </div>
{/* 
      {/* trial */}
      {/* <Homepage_card
        card_icon={<HiOutlineSparkles className="" />}
        title={"Plan Your Trip with AI"}
        subTitle={
          " Our AI-powered tool helps you create personalized itineraries based on your interests and preferences."
        } */}
      

      {/* card section */}
      <div className="homepage-cards-section">
        <Homepage_card
        card_icon={<HiOutlineSparkles  />}
        title={"Plan Your Trip with AI"}
        subTitle={
          "Our AI-powered tool helps you create personalized itineraries based on your interests and preferences."
        }
      />
      <Homepage_card
        card_icon={<HiOutlineUsers />
}
        title={"Explore Local Culture"}
        subTitle={
          "Immerse yourself in the rich tribal art, vibrant dance forms, and colorful festivals of Jharkhand."
        }
      />
      <Homepage_card
        card_icon={< LuBot/>}
        title={"Your Virtual Jharkhand Guide"}
        subTitle={
          "Chat with our AI-powered assistant for quick tips, trip ideas, and seamless support throughout your visit."
        }
      />
      </div>

      {/* homepage image gallery */}
      <div className="gallery-section">
        <h1 className="gallery-tagline">Gallery</h1>
        <div className="gallery-grid">
          <div className="grid-square"></div>
          <div className="grid-square"></div>
          <div className="grid-square"></div>
          <div className="grid-square"></div>
          <div className="grid-square"></div>
          <div className="grid-square"></div>
          <div className="grid-square"></div>
          <div className="grid-square"></div>
        </div>
      </div>
      <Footer/>
    </div>
  );
}
