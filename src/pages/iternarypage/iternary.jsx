import React, { useState } from "react";
import Navbar from "../../Components/navbar/navbar";
import Footer from "../../Components/footer/footer";
import "./iternaary.css";
import Chatbot from "../../Components/chatbot/chatbot";

export default function Iternary() {
  const [budget, setBudget] = useState("");

  const handleChange = (e) => {
    setBudget(e.target.value);
  };
  return (
    <div className="iternary-planning-section">
      <Navbar />
      <div className="iternary-planner">
        <h1 className="iternary-planner-title">
          AI Itinerary Planner for Jharkhand
        </h1>
        <h2 className="iternary-planner-subtitle">
          Craft your perfect journey with out intelligent assistent
        </h2>
        <div className="iternary-inputs">
          <div className="iternary-input-section-one">
            <div className="inner-div-section-one" >

            <h2 className="iternary-input-title">Enter the Destination</h2>
            <input type="text" placeholder="Enter your Destination" className="iternary-input" />
            </div>
            <div>

            <h2 className="iternary-input-title">Enter No of days</h2>
            <input type="text" placeholder="Enter No.of Days" className="iternary-input"/>
            </div>
          </div>
          <div className="iternary-input-section-one">
            <h2 className="iternary-input-title">Enter Group Size</h2>
            <input type="text" placeholder="Enter No of people" className="iternary-input" />
            <h2 className="iternary-input-title">
              Select the range of your Budget
            </h2>
            <select value={budget} onChange={handleChange} className="iternary-budget">
              <option value="">Choose Budget</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>
      </div>
      <Chatbot />
      <Footer />
    </div>
  );
}
