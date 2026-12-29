import { ArrowRight } from 'lucide-react';
import { about } from '../data/portfolioData';

export default function AboutSection({ onOpenLightbox }) {
  return (
    <section id="about" className="section">
      <div className="container">
        {/* Top split echoing bottom section of the inspiration JPG */}
        <div className="about-top" data-reveal="">
          <div>
            <span className="eyebrow">{about.heading}</span>
            <h2 className="section-title">
              {about.headlineLead}{' '}
              <span className="serif-italic" style={{ color: 'var(--pink-blush)' }}>
                {about.headlineItalic}
              </span>
            </h2>
          </div>

          <div className="about-right">
            <p className="about-statement">{about.intro}</p>
            <div className="about-cta-row">
              <span className="about-cta-note">
                Creativity, curiosity, strategy &amp; a little bit of instinct.
              </span>
              <a href="#work" className="pill-btn pill-btn--rose">
                <span>View selected work</span>
                <span className="pill-btn__icon" aria-hidden="true">
                  <ArrowRight size={15} />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Full Vision & Mission cards from PDF p02 */}
        <div className="vision-mission-grid">
          <article className="vm-card" data-reveal="delay-1">
            <h3 className="vm-card__title">My Vision</h3>
            {about.vision.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </article>

          <article className="vm-card" data-reveal="delay-2">
            <h3 className="vm-card__title">My Mission</h3>
            {about.mission.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <p className="vm-card__closing">{about.missionClosing}</p>
          </article>
        </div>

        {/* 3-photo strip from PDF p02 */}
        <div className="about-gallery">
          {about.photos.map((photo, idx) => (
            <button
              type="button"
              key={photo.src}
              className="photo-card"
              data-reveal={`delay-${idx + 1}`}
              onClick={() => onOpenLightbox({ src: photo.src, alt: photo.alt, title: photo.caption })}
              aria-label={`View larger photo: ${photo.caption}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                width="675"
                height="900"
                style={{ objectPosition: photo.position || '50% 35%' }}
              />
              <span className="photo-card__caption">{photo.caption}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
