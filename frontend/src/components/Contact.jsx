import { restaurant } from '../data/siteData.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import Icon from './Icons.jsx';

export default function Contact() {
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.address)}`;
  const embedLink = `https://www.google.com/maps?q=${encodeURIComponent(restaurant.address)}&output=embed`;

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Visit us"
          subtitle="We would love to welcome you."
        />
        <div className="contact-grid">
          <Reveal className="contact-info">
            <ul>
              <li>
                <Icon name="pin" />
                <div><h3>Address</h3><p>{restaurant.address}</p></div>
              </li>
              <li>
                <Icon name="phone" />
                <div><h3>Phone</h3><p><a href={`tel:${restaurant.phone.replace(/\s/g, '')}`}>{restaurant.phone}</a></p></div>
              </li>
              <li>
                <Icon name="mail" />
                <div><h3>Email</h3><p><a href={`mailto:${restaurant.email}`}>{restaurant.email}</a></p></div>
              </li>
              <li>
                <Icon name="clock" />
                <div>
                  <h3>Opening hours</h3>
                  {restaurant.hours.map((h) => (
                    <p key={h.days}>{h.days}: {h.time}</p>
                  ))}
                </div>
              </li>
            </ul>
            <div className="social" aria-label="Social media">
              {restaurant.social.map((s) => (
                <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <Icon name={s.icon} />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal className="map-card" delay={120}>
            <iframe
              title={`Map showing ${restaurant.name} in Navalur`}
              src={embedLink}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="map-caption">
              <div>
                <p>Find us in Navalur</p>
                <small>Near Pole Star on OMR Road, opposite Vivira Mall.</small>
              </div>
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">
                Open in Google Maps
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
