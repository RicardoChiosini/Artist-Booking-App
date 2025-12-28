import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaSpotify, FaSearch, FaHome, FaList, FaUser, FaBars, FaTimes } from 'react-icons/fa';
import '../../styles/components/Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const navItems = [
    { path: '/', label: 'Início', icon: <FaHome /> },
    { path: '/search', label: 'Buscar', icon: <FaSearch /> },
    { path: '/bookings', label: 'Reservas', icon: <FaList /> },
  ];
  
  const isActive = (path) => location.pathname === path;
  
  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <FaSpotify className="logo-icon" />
            <span className="logo-text">ArtistBooking</span>
            <span className="logo-badge">BR</span>
          </Link>
          
          {/* Navegação Desktop */}
          <div className="navbar-menu desktop">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
          
          {/* Menu do Usuário */}
          <div className="navbar-user">
            <button className="user-btn">
              <FaUser />
            </button>
          </div>
          
          {/* Botão Menu Mobile */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
        
        {/* Menu Mobile */}
        {isMobileMenuOpen && (
          <div className="mobile-menu">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`mobile-nav-item ${isActive(item.path) ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;