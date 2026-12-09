import SmartImage from './SmartImage.jsx';
import Reveal from './Reveal.jsx';

const formatPrice = (n) => `₹${n.toLocaleString('en-IN')}`;

export default function MenuCard({ item, delay = 0 }) {
  const isVeg = item.type === 'veg';
  return (
    <Reveal as="article" className="menu-card" delay={delay}>
      <div>
        <div className="menu-card-media">
          <SmartImage src={item.image} alt={`${item.name} – ${item.description}`} />
          <span className="price">{formatPrice(item.price)}</span>
        </div>
        <div className="menu-card-body">
          <span className={`diet-tag ${isVeg ? 'veg' : 'non-veg'}`}>
            <i aria-hidden="true" />
            {isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
          </span>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
          <a href="#reservation" className="card-link">Reserve a table &rarr;</a>
        </div>
      </div>
    </Reveal>
  );
}
