import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>About Aakansha Dairy</h3>
          <p>A family-owned farm dedicated to producing the purest milk and traditional desi ghee, untouched by industrial processes.</p>
          <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
            <FaFacebook size={24} style={{ cursor: 'pointer' }} />
            <FaInstagram size={24} style={{ cursor: 'pointer' }} />
            <FaTwitter size={24} style={{ cursor: 'pointer' }} />
          </div>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <p><Link to="/" style={{ color: '#ccc', textDecoration: 'none' }}>Home</Link></p>
          <p><Link to="/products" style={{ color: '#ccc', textDecoration: 'none' }}>Products</Link></p>
          <p><Link to="/about" style={{ color: '#ccc', textDecoration: 'none' }}>About Us</Link></p>
          <p><Link to="/login" style={{ color: '#ccc', textDecoration: 'none' }}>Login</Link></p>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>
          <p><FaMapMarkerAlt style={{ marginRight: '10px' }} /> 123 Dairy Farm, Green Pastures, India</p>
          <p><FaPhone style={{ marginRight: '10px' }} /> +91 98765 43210</p>
          <p><FaEnvelope style={{ marginRight: '10px' }} /> contact@aakanshadairy.com</p>
        </div>

        <div className="footer-section">
          <h3>Business Hours</h3>
          <p>Monday - Saturday: 7:00 AM - 8:00 PM</p>
          <p>Sunday: 7:00 AM - 12:00 PM</p>
          <p>Delivery Available: 6:00 AM - 10:00 AM</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Aakansha Dairy. All rights reserved. | Fresh & Pure Dairy from the heart of India</p>
      </div>
    </footer>
  );
};

export default Footer;
