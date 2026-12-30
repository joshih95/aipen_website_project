
import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <p className="hero-subtitle">
          PRESERVING THE HERITAGE OF UTTARAKHAND
        </p>

        <h1>
          The Art of <br />
          <span>Uttarakhand</span>
        </h1>

        <p className="hero-description">
          Discover the timeless beauty of Aipan,
          a traditional Himalayan folk art that
          celebrates culture, devotion and creativity.
        </p>

        <a href="#gallery" className="hero-button">
          Explore Collection
        </a>

      </div>

      <div className="hero-image">
        <img
          src="/aipan-hero.jpg"
          alt="Traditional Uttarakhand Aipan artwork"
        />
      </div>

    </section>
  );
}

export default Hero;
