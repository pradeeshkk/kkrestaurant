import { useState } from 'react';
import { heroImage, restaurant } from '../data/siteData.js';

export default function Hero() {
  const [imgOk, setImgOk] = useState(true);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="hero-eyebrow">{restaurant.tagline}</span>
          <h1 id="hero-title">A little <em>South</em>, served with soul.</h1>
          <p>
            {restaurant.name} brings together South Indian favourites, freshly ground spices and the warmth of a table made for sharing.
          </p>
          <div className="hero-actions">
            <a href="#menu" className="btn btn-saffron">Explore menu <span aria-hidden="true">&rarr;</span></a>
            <a href="#reservation" className="btn btn-light">Book a table</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-arch">
            {imgOk && (
              <img
                src={heroImage}
                alt="Chicken biryani at K.K.Restaurant"
                fetchpriority="high"
                decoding="async"
                onError={() => setImgOk(false)}
              />
            )}
          </div>

          <div className="hero-badge" aria-hidden="true">
            <svg className="ring" viewBox="0 0 100 100">
              <defs>
                <path id="badge-circle" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" />
              </defs>
              <text>
                <textPath href="#badge-circle" textLength="224" lengthAdjust="spacing">❧ Indian ❧ Restaurant</textPath>
              </text>
            </svg>
            <img className="mid" src="/images/restaurant-emblem.png" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
