import React, { useState, useEffect } from "react";
import "./Hero.css";

// Import images from assets folder
import wasteManagementImage from "../../assets/images/1c.jpg";
import containersImage from "../../assets/images/1d.jpg";
import communityCleanupImage from "../../assets/images/Plastic-Waste-Recycling-2400x1350.jpg";
import recyclingImage from "../../assets/images/8.jpg";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // 4 Slides showing Foster Investment Ltd objectives
  const slides = [
    {
      image: recyclingImage,
      title: "Fertilizer Production",
      description: "To produce fertilizers from the collected waste materials",
      badge: "Organic Recycling",
      
    },
    {
      image: communityCleanupImage,
      title: "Plastic Materials Reuse",
      description: "To sort-out plastic materials and give to communities for manufacturing usable products",
      badge: "Plastic Recycling",
      
    },
    {
      image: wasteManagementImage,
      title: "Glass Materials Recycling",
      description: "To sort-out glass materials for manufacturing household glass items",
      badge: "Glass Recycling",
      
    },
    {
      image: containersImage,
      title: "Metallic Waste Reuse",
      description: "To sort-out metallic and tin scraper materials for recycling companies",
      badge: "Metal Recycling",
      
    }
  ];

  // Auto slideshow - 7 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section id="home" className="hero">
      <div className="slideshow">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`slide ${index === currentSlide ? "active" : ""}`}
            style={{
              backgroundImage: `url(${slide.image})`
            }}
          >
            <div className="slide-overlay"></div>
            <div className="slide-content">
              <div className="hero-badge">{slide.badge}</div>

              <h2 className="slide-title">{slide.title}</h2>
              
              <h1 className="main-heading">
                Make Zanzibar Clean with Foster Investment Ltd
              </h1>

              <p className="slide-description">{slide.description}</p>
              <p className="objective-detail">{slide.objective}</p>
              
            </div>
          </div>
        ))}
      </div>

      {/* Slideshow Indicators */}
      <div className="slideshow-indicators">
        <div className="container">
          <div className="indicators">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentSlide ? "active" : ""}`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 📊 Stats Section */}
      <div className="hero-stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">ZRA</div>
              <div className="stat-label">Z0000126780</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">VRN</div>
              <div className="stat-label">07004105Y</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">TIN</div>
              <div className="stat-label">153-730-806</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Emergency Service</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;