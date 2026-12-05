import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/HeroSlider.css";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
    title: "Experience Luxury Living",
    description: "Enjoy comfortable rooms and premium hotel services.",
  },
  {
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    title: "Your Perfect Stay Awaits",
    description: "Discover beautiful hotels for your next journey.",
  },
  {
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d",
    title: "Relax And Refresh",
    description: "Experience unforgettable moments with us.",
  },
];

function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div
      className="hero-slider"
      style={{
        backgroundImage: `url(${slides[current].image})`,
      }}
    >
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>{slides[current].title}</h1>
          <p>{slides[current].description}</p>
          <button onClick={() => navigate("/rooms")}>
            Book Your Stay →
          </button>
        </div>
      </div>

      <button className="prev" onClick={prevSlide} aria-label="Previous slide">
        ❮
      </button>
      <button className="next" onClick={nextSlide} aria-label="Next slide">
        ❯
      </button>

      <div className="slider-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={current === index ? "active" : ""}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default HeroSlider;