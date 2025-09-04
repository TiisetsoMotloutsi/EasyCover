import React, { useState, useEffect } from "react";
import "./Navbar.css";
import img from "./2025.png";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-logo">
        <img src={img} alt="Logo" className="logo" />
      </div>

      <ul className="navbar-links">
        <li><a href="#home" className="nav-link">Home</a></li>
        <li><a href="#about" className="nav-link">About Us</a></li>
        <li><a href="#services" className="nav-link">Our Services</a></li>
        <li><a href="#plans" className="nav-link">Funeral Plans</a></li>
        <li><a href="#branches" className="nav-link">Branches</a></li>
        <li><a href="#contact" className="nav-link">Contact Us</a></li>
      </ul>

      <div className="navbar-button">
        <button className="cta-btn">Get Cover</button>
      </div>
    </nav>
  );
};

export default Navbar;
