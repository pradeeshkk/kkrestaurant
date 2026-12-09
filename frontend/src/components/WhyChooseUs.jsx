import { features } from '../data/siteData.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

function FeatureRow({ feature, delay }) {
  return (
    <Reveal as="li" className="feature" delay={delay}>
      <div className="feature-inner">
        <h3>{feature.title}</h3>
        <p>{feature.text}</p>
      </div>
    </Reveal>
  );
}

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section why">
      <div className="container why-grid">
        <div className="why-intro">
          <SectionHeading
            light
            eyebrow="The K.K. table"
            title="A meal is better when it feels like yours."
            subtitle="Easy mornings, long family lunches and familiar South Indian flavours."
          />
        </div>
        <ol className="feature-list">
          {features.map((f, i) => (
            <FeatureRow key={f.title} feature={f} delay={i * 80} />
          ))}
        </ol>
      </div>
    </section>
  );
}
