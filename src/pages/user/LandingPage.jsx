import React from "react";
import Navbar from "../../components/ui/Navbar";
import PrimaryButton from "../../components/ui/PrimaryButton";
import Card from "../../components/ui/Card";
import { useNavigate } from "react-router-dom";
import "../..//App.css"; // ensure path exists; App.css is in src/

const LandingPage = () => {
  const navigate = useNavigate();

  // handler functions required by spec:
  const handleExplore = () => {
    // go to listing page
    navigate("/listing");
  };

  const handleOrder = () => {
    // go to order page
    navigate("/order");
  };

  const features = [
    {
      id: 1,
      title: "Speed & Performance",
      description: "Turbo engines, responsive handling and sport-tuned suspensions.",
      image: "https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 2,
      title: "Fuel Efficiency",
      description: "Hybrid and electric models that maximize range and lower costs.",
      image: "https://images.pexels.com/photos/1149831/pexels-photo-1149831.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 3,
      title: "Luxury Comfort",
      description: "Premium interiors, advanced climate control and quiet cabins.",
      image: "https://images.pexels.com/photos/804126/pexels-photo-804126.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ];

  return (
    <div className="landing-container">
      <Navbar onGetStarted={handleExplore} />

      {/* Hero */}
      <section className="hero">
        <div className="hero-left">
          <h1>Drive with Power and Style</h1>
          <p>Explore modern cars designed for speed, comfort and sustainability.</p>
          <div className="hero-actions">
            <PrimaryButton label="Explore Models" onClick={handleExplore} />
            <PrimaryButton label="Order Now" onClick={handleOrder} typeStyle="secondary" />
          </div>
        </div>
        <div className="hero-right">
          <img
            src="https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Car"
            className="hero-img"
          />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="features">
        <h2>Car Features</h2>
        <p>Click any card to learn more</p>
        <div className="feature-grid">
          {features.map((f) => (
            <div key={f.id} className="feature-tile">
              <Card image={f.image} title={f.title} description={f.description} onClick={() => alert(`${f.title}\n\n${f.description}`)} />
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="about">
        <h2>About AutoHub</h2>
        <p>
          AutoHub is a car showroom and dealership offering a curated collection of cars for performance, efficiency and luxury.
          We provide test drives, financing and maintenance packages.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="contact">
        <h2>Contact Us</h2>
        <p>Visit our showroom or call to schedule a test drive.</p>
        <p>📍 123 Auto Street • 📞 +63 912 345 6789 • ✉️ autohub@cars.com</p>
      </section>

      <footer className="footer">
        <p>© 2025 AutoHub • Designed by Karen Salmorin</p>
      </footer>
    </div>
  );
};

export default LandingPage;
