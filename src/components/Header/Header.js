import React, { useState } from 'react';
import './Header.css';
import logoIcon from "../../assets/images/1b.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <div className="nav-wrapper">
          <div className="logo">
            <img 
              src={logoIcon} 
              alt="Foster Investment Logo" 
              className="logo-icon"
            />
            <span className="logo-text">Foster Investment Ltd</span>
          </div>
          
          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <a href="#home" className="nav-link">Home</a>
            <a href="#about" className="nav-link">About Us</a>
            <a href="#services" className="nav-link">Services</a>
            <a href="#contact" className="nav-link">Contact</a>
            <div className="auth-buttons">
              <button className="btn btn-secondary">Register</button>
              <button className="btn btn-primary">Login</button>
            </div>
          </nav>

          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;