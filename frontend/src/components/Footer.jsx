import { navLinks, restaurant } from '../data/siteData.js';
import Logo from './Logo.jsx';
import Icon from './Icons.jsx';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#home" aria-label="Back to top"><Logo /></a>
          <p>{restaurant.tagline}. Authentic flavours, made fresh every day.</p>
          <div className="social">
            {restaurant.social.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                <Icon name={s.icon} size={20} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer">
          <h3>Quick Links</h3>
          <ul>
            {navLinks.map((l) => (
              <li key={l.target}><a href={`#${l.target}`}>{l.label}</a></li>
            ))}
            <li><a href="#reservation">Reserve a Table</a></li>
          </ul>
        </nav>

        <div>
          <h3>Contact</h3>
          <ul>
            <li>{restaurant.address}</li>
            <li><a href={`tel:${restaurant.phone.replace(/\s/g, '')}`}>{restaurant.phone}</a></li>
            <li><a href={`mailto:${restaurant.email}`}>{restaurant.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {year} {restaurant.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
