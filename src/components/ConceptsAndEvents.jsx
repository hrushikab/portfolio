import { ArrowUpRight } from 'lucide-react';
import { conceptProjects, eventCities } from '../data/portfolioData';

export default function ConceptsAndEvents({ onOpenCaseStudy }) {
  return (
    <>
      {/* Academic Work / Concept Work (PDF p10) */}
      <section className="section section--bordered">
        <div className="container">
          <div className="section-header" data-reveal="">
            <div>
              <span className="eyebrow">Academic Projects / Concept Work</span>
              <h2 className="section-title">
                Creative strategy in{' '}
                <span className="serif-italic" style={{ color: 'var(--pink-blush)' }}>
                  practice
                </span>
              </h2>
            </div>
            <p className="section-lead">
              Explore each full interactive case study — complete with strategy, financials,
              slide galleries, and downloadable PDFs.
            </p>
          </div>

          <div className="concepts-grid">
            {conceptProjects.map((project, idx) => (
              <a
                key={project.id}
                href={`#/case-study/${project.slug}`}
                className="concept-card"
                data-reveal={`delay-${idx + 1}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenCaseStudy(project.slug);
                }}
                aria-label={`Read full case study: ${project.title} — ${project.category}`}
              >
                <div className="concept-card__media">
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    width="960"
                    height="600"
                  />
                </div>
                <div className="concept-card__body">
                  <div>
                    <h3 className="concept-card__title">{project.title}</h3>
                    <span className="concept-card__cat">{project.category} · Read case study</span>
                  </div>
                  <span className="concept-card__arrow" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Events (PDF p11) */}
      <section className="section section--bordered">
        <div className="container">
          <div className="section-header" data-reveal="">
            <div>
              <span className="eyebrow">Events</span>
              <h2 className="section-title">
                Marketing beyond the{' '}
                <span className="serif-italic" style={{ color: 'var(--pink-blush)' }}>
                  screen
                </span>
              </h2>
            </div>
            <p className="section-lead">
              Event coordination, brand presence and client experiences.
            </p>
          </div>

          <div className="cities-grid">
            {eventCities.map((item, idx) => (
              <article
                key={item.city}
                className={`city-card city-card--${item.tone}`}
                data-reveal={`delay-${(idx % 3) + 1}`}
              >
                <span className="city-card__tag">{item.tag}</span>
                <div>
                  <h3 className="city-card__name">{item.city}</h3>
                  <p className="city-card__detail">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
