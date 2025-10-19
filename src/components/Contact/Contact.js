import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will contact you shortly.');
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Contact Foster Investment Ltd</h2>
        <p className="contact-description">
          Get in touch with us for professional waste management services in Zanzibar
        </p>
        
        <div className="contact-grid">
          <div className="contact-info">
            <h3>Company Information</h3>
            <div className="contact-item">
              <strong>📍 Address:</strong><br/>
              P.O.BOX 1345, HOUSE KS KM 162<br/>
              AIRPORT ROAD, ZANZIBAR – TANZANIA
            </div>
            <div className="contact-item">
              <strong>📞 Phone:</strong><br/>
              +255 716920506<br/>
              +255 657 832 327
            </div>
            <div className="contact-item">
              <strong>📧 Email:</strong><br/>
              info@fosterinvestment.co.uk
            </div>
            <div className="contact-item">
              <strong>🕒 Business Hours:</strong><br/>
              24/7 Emergency Services Available
            </div>
            
            <div className="registration-info">
              <h4>Registration Details</h4>
              <p><strong>ZRA No:</strong> Z0000126780</p>
              <p><strong>VRN No:</strong> 07004105Y</p>
              <p><strong>TIN No:</strong> 153-730-806</p>
            </div>
          </div>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Your Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="company"
              placeholder="Company Name (if applicable)"
              value={formData.company}
              onChange={handleChange}
            />
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="">Select Service Needed</option>
              <option value="collection">Waste Collection & Removal</option>
              <option value="recycling">Recycling Services</option>
              <option value="cleanup">Community Cleanup</option>
              <option value="containers">Container Services</option>
              <option value="consulting">Environmental Consulting</option>
              <option value="emergency">Emergency Cleanup</option>
            </select>
            <textarea
              name="message"
              placeholder="Tell us about your waste management needs..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit" className="btn btn-primary">
              Request Service Quote
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;