import { restaurant } from '../data/siteData.js';

export default function Logo() {
  return (
    <span className="logo">
      <img src="/images/kk-restaurant-logo.png" alt={restaurant.name} />
    </span>
  );
}
