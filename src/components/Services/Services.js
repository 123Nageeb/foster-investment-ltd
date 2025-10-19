import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: '🚛',
      title: 'Waste Collection & Removal',
      description: 'Professional collection and removal of waste materials from commercial, industrial, and residential areas.',
      features: ['20 Feet Containers for construction sites', 'Regular scheduled collections', 'Emergency waste removal']
    },
    {
      icon: '🔄',
      title: 'Recycling & Reuse Programs',
      description: 'Transforming waste materials into valuable resources for the community.',
      features: [
        'Fertilizer production from organic waste',
        'Plastic materials sorting for community reuse',
        'Glass materials for household items manufacturing',
        'Metallic and tin scraper recycling'
      ]
    },
    {
      icon: '🏘️',
      title: 'Community Cleanup',
      description: 'Keeping neighborhoods clean and environmentally friendly across Zanzibar.',
      features: [
        'Paje, Bwejuu, Dongwe and Michamvi coverage',
        'Open space and rural environment cleanup',
        'Public area maintenance'
      ]
    },
    {
      icon: '📦',
      title: 'Waste Transportation',
      description: 'Safe and efficient transportation of waste materials to designated disposal sites.',
      features: [
        'Covered trucks to prevent spillage',
        'Proper waste segregation',
        'Environmental protection during transport'
      ]
    },
    {
      icon: '🏭',
      title: 'Industrial Waste Management',
      description: 'Comprehensive waste management solutions for industries and factories.',
      features: [
        'Industrial waste collection',
        'Construction debris removal',
        'Hazardous waste handling'
      ]
    },
    {
      icon: '💼',
      title: 'Environmental Consulting',
      description: 'Expert advice for sustainable waste management practices and environmental maintenance.',
      features: [
        'Waste management planning',
        'Environmental impact assessment',
        'Sustainable practices consulting'
      ]
    }
  ];

  const objectives = [
    "To produce fertilizers from the collected waste materials",
    "To sort-out plastic materials and give to member of the communities who grind and use it to manufacture different usable products",
    "To sort-out glass materials and give to the member of the communities who melt and use it to manufacture different usable household glass items",
    "To sort-out metallic and tin scraper waste materials and give it to scraper companies who melt and reuse it"
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <h2>Our Services</h2>
        <p className="services-intro">
          Foster Investment Ltd provides comprehensive waste management services across Zanzibar, 
          focusing on professional collection, recycling, and environmental protection.
        </p>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="objectives-section">
          <h3>Our Recycling Objectives</h3>
          <div className="objectives-list">
            {objectives.map((objective, index) => (
              <div key={index} className="objective-item">
                <span className="objective-number">{index + 1}</span>
                <p>{objective}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="coverage-area">
          <h3>Service Coverage Area</h3>
          <p>We are registered and authorized to provide waste removal services in the following areas:</p>
          <div className="areas-grid">
            <div className="area">Paje</div>
            <div className="area">Bwejuu</div>
            <div className="area">Dongwe</div>
            <div className="area">Michamvi</div>
          </div>
          <p className="agency-note">
            Foster Investment Ltd is the Waste Removal Agency from South District Council Unguja
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;