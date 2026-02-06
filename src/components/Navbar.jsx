import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { path: "/", label: "Home", icon: "🏠" },
    { path: "/todos", label: "Todos", icon: "📋" },
    { path: "/posts", label: "Posts", icon: "📰" },
    { path: "/about", label: "About", icon: "ℹ️" },
    { path: "/contact", label: "Contact", icon: "📞" }
  ];

  return (
    <>
      <nav className="navbar">
        <div className="nav-inner">
          {/* Brand */}
          <Link to="/" className="brand">
            <div className="logo">🌀</div>
            <div className="brand-text">
              <span className="brand-title">ANOWER</span>
              <span className="brand-sub">• WIND POWER •</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="desktop-menu">
            {menuItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${
                  location.pathname === item.path ? "active" : ""
                }`}
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            ))}
            <button className="cta-btn">✨ Get Started</button>
          </div>

          {/* Mobile Toggle */}
          <button
            className={`mobile-toggle ${isMenuOpen ? "open" : ""}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Overlay */}
      <div
        className={`mobile-overlay ${isMenuOpen ? "open" : ""}`}
        onClick={() => setIsMenuOpen(false)}
      ></div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
        {menuItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            onClick={() => setIsMenuOpen(false)}
            className={`mobile-link ${
              location.pathname === item.path ? "active" : ""
            }`}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        ))}
        <button className="mobile-cta">✨ Get Started</button>
      </div>

      {/* STYLES */}
      <style>{`
        * {
          box-sizing: border-box;
        }

        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: linear-gradient(135deg,#0f2027,#203a43,#2c5364);
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }

        .nav-inner {
          max-width: 1400px;
          margin: auto;
          padding: 0 20px;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        /* Brand */
        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          color: white;
        }

        .logo {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: linear-gradient(135deg,#00b4db,#0083b0);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .brand-title {
          font-size: 22px;
          font-weight: 800;
          background: linear-gradient(90deg,#00b4db,#00d4ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .brand-sub {
          font-size: 9px;
          color: #8fa3b7;
          letter-spacing: 3px;
        }

        /* Desktop */
        .desktop-menu {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .nav-link {
          color: rgba(255,255,255,0.9);
          text-decoration: none;
          padding: 12px 18px;
          border-radius: 10px;
          display: flex;
          gap: 8px;
          transition: 0.3s;
        }

        .nav-link:hover {
          background: rgba(0,180,219,0.15);
          transform: translateY(-2px);
        }

        .nav-link.active {
          background: rgba(0,180,219,0.25);
          color: #00d4ff;
          font-weight: 600;
        }

        .cta-btn {
          margin-left: 12px;
          padding: 12px 22px;
          border-radius: 10px;
          border: none;
          background: linear-gradient(135deg,#00b4db,#0083b0);
          color: white;
          cursor: pointer;
          font-weight: 600;
        }

        /* Mobile Toggle */
        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          flex-direction: column;
          gap: 6px;
        }

        .mobile-toggle span {
          width: 26px;
          height: 3px;
          background: white;
          transition: 0.3s;
        }

        .mobile-toggle.open span:nth-child(1) {
          transform: rotate(45deg) translate(6px,6px);
        }

        .mobile-toggle.open span:nth-child(2) {
          opacity: 0;
        }

        .mobile-toggle.open span:nth-child(3) {
          transform: rotate(-45deg) translate(6px,-6px);
        }

        /* Mobile Menu */
        .mobile-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          opacity: 0;
          pointer-events: none;
          transition: 0.3s;
          z-index: 999;
        }

        .mobile-overlay.open {
          opacity: 1;
          pointer-events: auto;
        }

        .mobile-menu {
          position: fixed;
          top: 70px;
          right: -100%;
          width: 280px;
          height: calc(100vh - 70px);
          background: linear-gradient(135deg,#0f2027,#203a43);
          transition: right 0.35s ease;
          padding: 20px;
          z-index: 1000;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .mobile-menu.open {
          right: 0;
        }

        .mobile-link {
          color: white;
          text-decoration: none;
          padding: 14px;
          border-radius: 10px;
          display: flex;
          gap: 10px;
          background: rgba(255,255,255,0.05);
        }

        .mobile-link.active {
          background: rgba(0,180,219,0.25);
          color: #00d4ff;
          font-weight: 600;
        }

        .mobile-cta {
          margin-top: auto;
          padding: 14px;
          border-radius: 10px;
          border: none;
          background: linear-gradient(135deg,#00b4db,#0083b0);
          color: white;
          font-weight: 600;
        }

        /* Responsive */
        @media (max-width: 900px) {
          .desktop-menu {
            display: none;
          }

          .mobile-toggle {
            display: flex;
          }
        }

        @media (max-width: 480px) {
          .nav-inner {
            height: 60px;
          }

          .mobile-menu {
            top: 60px;
            height: calc(100vh - 60px);
          }
        }
      `}</style>
    </>
  );
}

export default Navbar;
