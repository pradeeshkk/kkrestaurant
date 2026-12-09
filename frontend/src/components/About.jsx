import { aboutImage, restaurant } from '../data/siteData.js';
import SmartImage from './SmartImage.jsx';
import Reveal from './Reveal.jsx';

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about-grid">
        <Reveal className="about-image">
          <SmartImage src={aboutImage} alt={`Dining room at ${restaurant.name}`} />
        </Reveal>

        <Reveal className="about-text" delay={120}>
          <span className="eyebrow">Our Story</span>
          <h2>A garden of flavours, rooted in tradition</h2>
          <p>
            {restaurant.name} began with a simple belief: South Indian food deserves to be cooked slowly,
            served generously and enjoyed together. Our kitchen honours the traditions of the South –
            from crisp dosas and fluffy idlis to rich biryanis and festive banana-leaf meals.
          </p>
          <p>
            Our cooking philosophy is honest and unhurried. We grind our batters on stone, roast our spice
            blends in small batches and temper every dish with care, so every plate tastes the way it
            should: fragrant, balanced and deeply satisfying.
          </p>
          <ul className="about-points">
            <li>Stone-ground batters and small-batch spice blends</li>
            <li>Pure ghee, cold-pressed oils and fresh coconut</li>
            <li>Warm hospitality for families and celebrations</li>
          </ul>
          <a href="#menu" className="btn btn-dark">Discover the menu <span aria-hidden="true">&rarr;</span></a>
        </Reveal>
      </div>
    </section>
  );
}
