import { useEffect, useState } from 'react';
import { galleryImages } from '../data/siteData.js';
import SectionHeading from './SectionHeading.jsx';
import SmartImage from './SmartImage.jsx';
import Icon from './Icons.jsx';

export default function Gallery() {
  const [active, setActive] = useState(null); // index of the open image

  useEffect(() => {
    if (active === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') setActive((i) => (i + 1) % galleryImages.length);
      if (e.key === 'ArrowLeft') setActive((i) => (i - 1 + galleryImages.length) % galleryImages.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <SectionHeading
          eyebrow="Gallery"
          title="A feast for the eyes"
          subtitle="Glimpses of our dishes, our dining room and the moments shared at our tables."
        />
        <div className="gallery-grid">
          {galleryImages.map((img, i) => (
            <button
              key={img.src}
              type="button"
              className={`gallery-item ${img.size}`}
              onClick={() => setActive(i)}
              aria-label={`Open image: ${img.alt}`}
            >
              <SmartImage src={img.src} alt={img.alt} />
              <span className="gallery-cap" aria-hidden="true">{img.alt}</span>
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => setActive(null)}
        >
          <button type="button" className="lightbox-close" aria-label="Close preview" onClick={() => setActive(null)}>
            <Icon name="close" />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <SmartImage src={galleryImages[active].src.replace('w=800', 'w=1400').replace('w=1000', 'w=1400')} alt={galleryImages[active].alt} />
            <figcaption>{galleryImages[active].alt}</figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
