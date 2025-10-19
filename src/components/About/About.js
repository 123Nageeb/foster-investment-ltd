import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <h2>About Foster Investment Ltd</h2>
            <p className="about-description">
              Foster Investment Ltd is the waste management specialist dealing with the process 
              of collecting/removal, treating, recycling, disposing, transporting and monitoring 
              of different waste materials around Zanzibar.
            </p>
            
            <div className="company-info">
              <h3>Company Profile</h3>
              <p>
                We are registered and have the right to remove/collect waste at Paje, Bwejuu, 
                Dongwe and Michamvi as South Council agency. The company was formed to provide 
                waste management services in the commercial and industrial sectors based in Tanzania – Zanzibar.
              </p>
              
              <div className="mission-vision">
                <div className="mission">
                  <h4>Our Mission</h4>
                  <p>To provide professional waste management services that are completed on time, safely and in professional manner.</p>
                </div>
                <div className="vision">
                  <h4>Our Vision</h4>
                  <p>To make Zanzibar clean and attractive, enabling everyone to fully enjoy the natural beauty of all surroundings.</p>
                </div>
              </div>

              <div className="philosophy">
                <h4>Our Philosophy</h4>
                <ul>
                  <li>Create detailed schedule and resources plan to meet customer's services objective</li>
                  <li>Supervise closely on quality of work done</li>
                  <li>Complete and commission the services on time</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="about-image">
            <div className="image-placeholder">
              <div className="contact-card">
                <h4>Contact Information</h4>
                <p><strong>Address:</strong> P.O.BOX 1345, HOUSE KS KM 162, AIRPORT ROAD, ZANZIBAR – TANZANIA</p>
                <p><strong>Phone:</strong> +255 716920506 / +255 657 832 327</p>
                <p><strong>Email:</strong> info@fosterinvestment.co.uk</p>
                <p><strong>Registration:</strong> ZRA No. Z0000126780</p>
                <p><strong>VRN:</strong> 07004105Y</p>
                <p><strong>TIN:</strong> 153-730-806</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;