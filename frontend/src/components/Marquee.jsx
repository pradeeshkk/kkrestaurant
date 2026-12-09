import { menuItems } from '../data/siteData.js';

// A slow strip of dish names between the hero and the story.
// It reads straight from the menu data, so there is nothing extra to maintain.
function Run({ hidden = false }) {
  return (
    <div className="marquee-run" style={{ display: 'flex' }} aria-hidden={hidden || undefined}>
      {menuItems.map((item) => (
        <span className="marquee-item" key={item.id}>
          {item.name}
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15z" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        <Run />
        <Run hidden />
      </div>
    </div>
  );
}
