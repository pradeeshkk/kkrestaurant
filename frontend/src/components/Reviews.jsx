import { reviews } from '../data/siteData.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import Icon from './Icons.jsx';

export default function Reviews() {
  return (
    <section id="reviews" className="section reviews">
      <div className="container">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="Words from our guests"
          subtitle="A few kind words from our guests."
        />
        <div className="review-grid">
          {reviews.map((r, i) => (
            <Reveal as="figure" key={r.name} className={`review ${i === 0 ? 'review--lead' : ''}`} delay={i * 100}>
              <div>
                <div className="stars" role="img" aria-label={`${r.rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Icon key={n} name="star" size={18} filled={n <= r.rating} className={n <= r.rating ? 'on' : 'off'} />
                  ))}
                </div>
                <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
              </div>
              <figcaption>{r.name}</figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
