import React from "react";
import "./mapcomponent.css";

export default function Mapcomponent() {
  const mapUrl =
    "https://www.google.com/maps/place/Karamveer+Bhaurao+Patil+College+of+Engineering/@17.690762,74.0131747,17.12z/data=!4m6!3m5!1s0x3bc239e8fb3221f3:0x596ce6764a0160ec!8m2!3d17.6908436!4d74.0152806!16s%2Fg%2F1hdzs5snr?entry=ttu&g_ep=EgoyMDI1MTIwMi4wIKXMDSoASAFQAw%3D%3D";
  return (
    <a href= {mapUrl} target="_blank" rel="noopener noreferrer">
      <img src="src\assets\contact_us_map_img.jpg" alt="map" className="map-img" />
    </a>
  );
}
