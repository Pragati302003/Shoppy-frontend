
import React from "react";
import "./CSS/Footer.css";

const Footer = () => {
  return (
    <footer className="shoppy-footer">
      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-brand">
          <h2>Shoppy<span>.</span></h2>

          <p>
            Discover a smarter way to shop. Explore quality products,
            great deals, and an amazing shopping experience all in one place.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">◎</a>
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="YouTube">▶</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/products">Products</a>
          <a href="/contact">Contact Us</a>
        </div>

        {/* Customer Support */}
        <div className="footer-links">
          <h3>Customer Support</h3>
          <a href="/faq">FAQs</a>
          <a href="/shipping">Shipping & Delivery</a>
          <a href="/returns">Returns & Refunds</a>
          <a href="/privacy">Privacy Policy</a>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>✉ support@shoppy.com</p>
          <p>☎ +91 98765 43210</p>
          <p>⌖ India</p>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>© 2026 Shoppy. All rights reserved.</p>

        <p>
          Made with <span className="footer-heart">♥</span> for shoppers
        </p>
      </div>

    </footer>
  );
};

export default Footer;
