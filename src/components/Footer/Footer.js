import React from 'react';
import './Footer.css';
import logoIcon from "../../assets/images/1b.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section company-info">
            <div className="footer-logo">
              <img 
                src={logoIcon} 
                alt="Foster Investment Ltd" 
                className="logo-icon"
              />
              <span className="logo-text">Foster Investment Ltd</span>
            </div>
            <p className="footer-mission">Making Zanzibar Clean through professional waste management services.</p>
            <div className="footer-contact">
              <p className="contact-item">📧 info@fosterinvestment.co.uk</p>
              <p className="contact-item">📞 +255 716920506 / +255 657 832 327</p>
              <p className="contact-item">📍 P.O.BOX 1345, Airport Road, Zanzibar</p>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>
          
          <div className="footer-section">
            <h4>Our Services</h4>
            <a href="#services">Waste Collection</a>
            <a href="#services">Recycling</a>
            <a href="#services">Community Cleanup</a>
            <a href="#services">Container Services</a>
            <a href="#services">Environmental Consulting</a>
          </div>
          
          <div className="footer-section company-info">
            <h4>Legal Information</h4>
            <p className="legal-info">ZRA: Z0000126780</p>
            <p className="legal-info">VRN: 07004105Y</p>
            <p className="legal-info">TIN: 153-730-806</p>
            <p className="coverage-note">Serving: Paje, Bwejuu, Dongwe, Michamvi</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Foster Investment Ltd. All rights reserved. | Waste Removal Agency from South District Council Unguja</p>
          <p className="signature">...MSMohamed... - Managing Director, Foster Investment Ltd</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;