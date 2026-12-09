
import React, { useEffect, useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import "./CSS/Header.css";

const Header = () => {

  // self code
  const [token,setToken] = useState(null)

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // self code
  useEffect(()=>{
    setToken(sessionStorage.getItem('token'))
  },[])

  return (
    <header className="custom-header">
      <div className="header-container">

        {/* Logo */}
        <div className="header-logo">
          <a href="/">
            Shoppy<span>.</span>
          </a>
        </div>

        {/* Navigation */}
        <nav className={`header-nav ${menuOpen ? "active" : ""}`}>
          <a href="/" onClick={closeMenu}>Home</a>
          <a href="/about" onClick={closeMenu}>About</a>
          <a href="/contact" onClick={closeMenu}>Contact</a>
          <a href="/products" onClick={closeMenu}>Products</a>

          {/* Mobile Cart */}
          <a
            href="/cart"
            className="mobile-cart-link"
            onClick={closeMenu}
          >
            <FaShoppingCart />
            Cart
            <span className="mobile-cart-count">0</span>
          </a>

          {/* Mobile Login and Signup */}
          <div className="mobile-auth-buttons">
            <a href="/login" className="login-btn" onClick={closeMenu}>
              Login
            </a>

            <a href="/signup" className="signup-btn" onClick={closeMenu}>
              Signup
            </a>
          </div>
        </nav>

        {/* Desktop Cart and Buttons */}
        <div className="header-auth">

          <a href="/cart" className="header-cart" aria-label="Shopping Cart">
            <FaShoppingCart />
            <span className="cart-count">0</span>
          </a>

          {
            token?
            <a href="/profile" className="profile-btn" aria-label="User Profile">Profile</a>
            :
            <>
              <a href="/login" className="login-btn">
                Login
              </a>

              <a href="/signup" className="signup-btn">
                Signup
              </a>
            </>
          }

        </div>

        {/* Hamburger Menu */}
        <button
          className={`menu-toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </header>
  );
};

export default Header;
