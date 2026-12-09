import { useState } from 'react';
import { menuItems } from '../data/siteData.js';
import SectionHeading from './SectionHeading.jsx';
import MenuCard from './MenuCard.jsx';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Vegetarian' },
  { id: 'non-veg', label: 'Non-Vegetarian' },
];

export default function Menu() {
  const [filter, setFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const filteredItems = filter === 'all' ? menuItems : menuItems.filter((i) => i.type === filter);
  const items = showAll ? filteredItems : filteredItems.slice(0, 3);

  const toggleMenu = () => {
    if (showAll) {
      setShowAll(false);
      // Wait until React has collapsed the full menu before showing the dishes.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const dishes = document.getElementById('menu-dishes');
          if (!dishes) return;
          const top = dishes.getBoundingClientRect().top + window.scrollY - 94;
          // Jump in one frame so the gallery below never appears during a
          // smooth scroll transition.
          window.scrollTo({ top, behavior: 'instant' });
        });
      });
      return;
    }
    setShowAll(true);
  };

  return (
    <section id="menu" className="section menu">
      <div className="container">
        <div className="menu-head">
          <SectionHeading
            eyebrow="From the kitchen"
            title="A few things to come hungry for."
            subtitle="A small selection from our menu, made fresh and served with care."
          />

          <div className="filter-tabs" role="group" aria-label="Filter menu by diet">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                className={filter === f.id ? 'is-active' : ''}
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div id="menu-dishes" className="menu-grid" aria-live="polite">
          {items.map((item, i) => (
            <MenuCard key={`${filter}-${item.id}`} item={item} delay={i * 70} />
          ))}
        </div>
        <div className="menu-more">
          <button type="button" className="btn btn-outline-dark" onClick={toggleMenu} aria-expanded={showAll}>
            {showAll ? 'Show signature dishes' : 'Browse the full menu'} <span aria-hidden="true">{showAll ? '↑' : '↓'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
