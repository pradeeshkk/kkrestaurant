import Reveal from './Reveal.jsx';

export default function SectionHeading({ eyebrow, title, subtitle, light = false, center = false }) {
  const classes = ['section-heading', light && 'on-dark', center && 'center'].filter(Boolean).join(' ');
  return (
    <Reveal className={classes}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </Reveal>
  );
}
