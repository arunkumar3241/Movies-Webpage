import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <div className="navbar">
      
     
      <div className="logo">
        LOGOBAKERY
      </div>

      
      <ul className="nav-links">
        <li>Services</li>
        <li>Projects</li>
        <li>About</li>
      </ul>

      
      <button className="contact-btn">
        Contact
      </button>

    </div>
  );
}

export default Navbar;