import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaWifi,
  FaUtensils,
  FaBellConcierge,
  FaSpa,
  FaShieldHalved,
  FaCar,
} from "react-icons/fa6";
import "../../Styles/AboutPage.css";

const amenities = [
  {
    icon: <FaWifi />,
    title: "High-Speed Wi-Fi",
    desc: "Complimentary fibre connectivity across all rooms, lounges, and workspaces.",
  },
  {
    icon: <FaUtensils />,
    title: "Fine Dining",
    desc: "Multi-cuisine restaurant serving fresh local Gujarati, coastal, and global dishes.",
  },
  {
    icon: <FaBellConcierge />,
    title: "24/7 Concierge",
    desc: "Round-the-clock front desk assistance, travel planning, and room service.",
  },
  {
    icon: <FaSpa />,
    title: "Spa & Wellness",
    desc: "Rejuvenating therapies, fitness studio, and serene poolside relaxation.",
  },
  {
    icon: <FaShieldHalved />,
    title: "Safe & Secure",
    desc: "24-hour CCTV monitoring, keycard access, and in-room digital safes.",
  },
  {
    icon: <FaCar />,
    title: "Valet & Transfers",
    desc: "Free on-site parking and punctual airport or railway station pickups.",
  },
];

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="about-page">
      {/* Hero Banner */}
      <section className="about-hero">
        <span className="about-tag">WELCOME TO LUXURYSTAY</span>
        <h1>Where Coastal Calm Meets Warm Hospitality</h1>
        <p>
          Designed for leisure travellers, families, and business guests who
          value comfort, thoughtful service, and memorable stays.
        </p>
      </section>

      {/* Story Section */}
      <section className="about-story">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
            alt="LuxuryStay Resort View"
          />
        </div>

        <div className="about-text">
          <h2>Our Story</h2>
          <p>
            Founded with a vision to blend timeless Indian hospitality with
            modern luxury, <strong>LuxuryStay</strong> offers thoughtfully
            curated rooms, suites, and private villas along the scenic coast.
          </p>
          <p>
            Whether you are visiting for a weekend getaway, a family
            celebration, or a work trip, our dedicated team ensures every detail
            of your stay is effortless—from instant online booking to smooth
            check-out.
          </p>

          <div className="about-highlights">
            <div className="highlight-box">
              <strong>50+</strong>
              <span>Luxury Rooms</span>
            </div>
            <div className="highlight-box">
              <strong>10,000+</strong>
              <span>Happy Guests</span>
            </div>
            <div className="highlight-box">
              <strong>4.9 ★</strong>
              <span>Guest Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Grid */}
      <section className="about-amenities">
        <div className="section-heading">
          <h2>Amenities & Services</h2>
          <p>Everything you need for a relaxing, worry-free stay.</p>
        </div>

        <div className="amenities-grid">
          {amenities.map((item, index) => (
            <div className="amenity-card" key={index}>
              <div className="amenity-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="about-cta">
        <h2>Ready to Plan Your Next Stay?</h2>
        <p>Explore our rooms and suites and book directly in minutes.</p>
        <div className="cta-buttons">
          <button
            className="about-btn-primary"
            onClick={() => navigate("/rooms")}
          >
            Explore Rooms →
          </button>
          <button
            className="about-btn-outline"
            onClick={() => navigate("/contact")}
          >
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
}