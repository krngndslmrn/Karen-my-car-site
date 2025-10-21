import React from "react";
import PrimaryButton from "./PrimaryButton";
import { Link } from "react-router-dom";

const Navbar = ({ onGetStarted }) => {
  return (
    <nav className="navbar">
      <div className="brand">AutoHub</div>
      <div className="nav-links">
        <a href="#features">Features</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
        {/* use Link if you want route navigation:
            <Link to="/listing">Listing</Link>
        */}
      </div>
      <div>
        <PrimaryButton label="Get Started" onClick={onGetStarted} />
      </div>
    </nav>
  );
};

export default Navbar;
