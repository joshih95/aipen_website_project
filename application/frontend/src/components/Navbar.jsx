
import React from 'react';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <h2>AIPAN</h2>
        <span>Art of Uttarakhand</span>
      </div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#collection">Collection</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

    </nav>
  );
}

export default Navbar;
