import { articles, capabilities, globalLens } from '../data/portfolioData';

export default function GlobalAndWriting({ onOpenLightbox }) {
  return (
    <>
      {/* Global Perspective (PDF p12) */}
      <section id="global" className="section section--bordered">
        <div className="container">
          <div className="global-grid">
            <div data-reveal="">
              <span className="eyebrow">{globalLens.eyebrow}</span>
              <h2 className="section-title">
                A global{' '}
                <span className="serif-italic" style={{ color: 'var(--pink-blush)' }}>
                  lens
                </span>
              </h2>
              <p className="section-lead" style={{ marginTop: 14 }}>
                {globalLens.subtitle}
              </p>

              <div className="global-cities-row" aria-label="Cities of luxury learning">
                {globalLens.cities.map((city, i) => (
                  <span
                    key={city}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 16 }}
                  >
                    <span>{city}</span>
                    {i < globalLens.cities.length - 1 && (
                      <span className="global-cities-sep" aria-hidden="true">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <div className="education-box">
                <p className="education-box__degree">{globalLens.degree}</p>
                <p className="education-box__schools">{globalLens.schools}</p>
                <span
                  style={{
                    display: 'block',
                    marginTop: 12,
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    color: 'var(--text-muted)',
                  }}
                >
                  {globalLens.tag}
                </span>
              </div>
            </div>

            <div className="global-photos" data-reveal="delay-2">
              <button
                type="button"
                className="case-img-btn"
                style={{ aspectRatio: '3 / 4' }}
                onClick={() =>
                  onOpenLightbox({
                    src: globalLens.photos[0].src,
                    alt: globalLens.photos[0].alt,
                    title: globalLens.photos[0].label,
                  })
                }
                aria-label={`Enlarge photo: ${globalLens.photos[0].label}`}
              >
                <img
                  src={globalLens.photos[0].src}
                  alt={globalLens.photos[0].alt}
                  loading="lazy"
                  width="480"
                  height="640"
                  style={{ objectPosition: globalLens.photos[0].position || '50% 50%' }}
                />
              </button>

              <div className="global-photos__stack">
                {globalLens.photos.slice(1).map((photo) => (
                  <button
                    type="button"
                    key={photo.src}
                    className="case-img-btn"
                    style={{ aspectRatio: '4 / 4' }}
                    onClick={() =>
                      onOpenLightbox({
                        src: photo.src,
                        alt: photo.alt,
                        title: photo.label,
                      })
                    }
                    aria-label={`Enlarge photo: ${photo.label}`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      width="480"
                      height="640"
                      style={{ objectPosition: photo.position || '50% 24%' }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Thought Leadership / Writing on Luxury (PDF p13) */}
      <section id="writing" className="section section--bordered">
        <div className="container">
          <div className="section-header" data-reveal="">
            <div>
              <span className="eyebrow">Thought Leadership</span>
              <h2 className="section-title">
                Writing on{' '}
                <span className="serif-italic" style={{ color: 'var(--pink-blush)' }}>
                  luxury
                </span>
              </h2>
            </div>
            <p className="section-lead">
              Selected LinkedIn articles exploring craftsmanship, innovation, and India’s
              growing place in global luxury.
            </p>
          </div>

          <div className="articles-grid">
            {articles.map((article, idx) => (
              <article
                className="article-card"
                key={article.id}
                data-reveal={`delay-${idx + 1}`}
              >
                <button
                  type="button"
                  className="article-card__img"
                  onClick={() =>
                    onOpenLightbox({
                      src: article.image,
                      alt: article.alt,
                      title: article.title,
                      note: article.subtitle,
                    })
                  }
                  aria-label={`View image for ${article.title}`}
                >
                  <img
                    src={article.image}
                    alt={article.alt}
                    loading="lazy"
                    width="516"
                    height="516"
                  />
                </button>
                <div>
                  <span className="article-card__source">{article.source}</span>
                  <h3 className="article-card__title">{article.title}</h3>
                  <p className="article-card__sub">{article.subtitle}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities (PDF p14) */}
      <section className="section section--bordered">
        <div className="container">
          <div data-reveal="">
            <span className="eyebrow">Capabilities</span>
            <h2 className="section-title">
              What I bring to a{' '}
              <span className="serif-italic" style={{ color: 'var(--pink-blush)' }}>
                team
              </span>
            </h2>
          </div>

          <div className="capabilities-list" data-reveal="delay-1">
            {capabilities.map((cap) => (
              <div className="cap-row" key={cap.num}>
                <span className="cap-row__num">{cap.num}</span>
                <span className="cap-row__name">{cap.name}</span>
                <span className="cap-row__items">{cap.items}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
