import { useState } from 'react';
import NJ from '../assest/NJ.png';
import './CSS/navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);
  return (
    <div className="header">
      <div className="header-logo">
        <a href="#home">
          <img src={NJ} alt="Logo" className="logo-img" />
        </a>
      </div>
        {/* Hamburger menu icon */}
      <div className="menu-icon" onClick={toggleMenu}>
        &#9776;
      </div>
      {/* for desktop */}
      <div className="header-links">
        <a href="#projects">Projects</a>
        <a href="#about">About Me</a>
        <a href="#contact">Contact Me</a>
      </div>
      {/* for smaller devices */}
      <div className={`mobile-menu ${menuOpen ? 'active' : ''}`}>
        <a href="#projects" onClick={toggleMenu}>Projects</a>
        <a href="#about" onClick={toggleMenu}>About Me</a>
        <a href="#contact" onClick={toggleMenu}>Contact Me</a>
      </div>
    </div>
  );
}
