import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Grid2x2,
  Layers,
  ZoomIn,
} from 'lucide-react';
import { detailedCaseStudies } from '../data/caseStudiesData';
import { profile } from '../data/portfolioData';

function SectionBlock({ section, onOpenLightbox }) {
  const [activeTab, setActiveTab] = useState(0);
  const [activeRegion, setActiveRegion] = useState('All');

  const header = (section.eyebrow || section.title || section.intro) && (
    <div className="cs-section__head">
      {section.eyebrow && <span className="eyebrow">{section.eyebrow}</span>}
      {section.title && <h2 className="cs-section__title">{section.title}</h2>}
      {section.intro && <p className="cs-section__intro">{section.intro}</p>}
    </div>
  );

  if (section.type === 'split-cards') {
    return (
      <section id={section.id} className="cs-section" data-reveal="">
        {header}
        <div className="cs-grid cs-grid--2">
          {section.cards.map((card) => (
            <article className="cs-card" key={card.title}>
              {card.eyebrow && <span className="cs-card__eyebrow">{card.eyebrow}</span>}
              <h3 className="cs-card__title">{card.title}</h3>
              {card.body && <p className="cs-card__body">{card.body}</p>}
              {card.bullets && (
                <ul className="cs-list">
                  {card.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (section.type === 'pillars') {
    const colClass = section.items.length === 4 ? 'cs-grid--4' : 'cs-grid--3';
    return (
      <section id={section.id} className="cs-section" data-reveal="">
        {header}
        <div className={`cs-grid ${colClass}`}>
          {section.items.map((item) => (
            <article className="cs-card cs-card--pillar" key={item.title}>
              <span className="cs-pillar-num">{item.num}</span>
              <h3 className="cs-card__title">{item.title}</h3>
              <p className="cs-card__body">{item.body}</p>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (section.type === 'cards') {
    const colClass =
      section.columns === 3 ? 'cs-grid--3' : 'cs-grid--2';
    return (
      <section id={section.id} className="cs-section" data-reveal="">
        {header}
        <div className={`cs-grid ${colClass}`}>
          {section.items.map((item) => (
            <article className="cs-card" key={item.title}>
              {item.tag && <span className="cs-card__eyebrow">{item.tag}</span>}
              <h3 className="cs-card__title">{item.title}</h3>
              <p className="cs-card__body">{item.body}</p>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (section.type === 'numbered-list') {
    return (
      <section id={section.id} className="cs-section" data-reveal="">
        {header}
        <div className="cs-numbered-list">
          {section.items.map((item) => (
            <article className="cs-numbered-row" key={item.num}>
              <span className="cs-numbered-row__num">{item.num}</span>
              <h3 className="cs-numbered-row__title">{item.title}</h3>
              <p className="cs-numbered-row__body">{item.body}</p>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (section.type === 'visual-feature') {
    return (
      <section id={section.id} className="cs-section" data-reveal="">
        {header}
        <figure className="cs-visual-figure">
          <button
            type="button"
            className="cs-visual-btn"
            onClick={() =>
              onOpenLightbox({
                src: section.image,
                alt: section.alt,
                title: section.title,
                note: section.caption,
              })
            }
            aria-label={`Enlarge ${section.title}`}
          >
            <img
              src={section.image}
              alt={section.alt}
              loading="lazy"
              width="1280"
              height="720"
            />
            <span className="cs-visual-zoom" aria-hidden="true">
              <ZoomIn size={16} />
              <span>Inspect full slide</span>
            </span>
          </button>
          {section.caption && (
            <figcaption className="cs-visual-caption">{section.caption}</figcaption>
          )}
        </figure>

        {section.highlights && (
          <div className="cs-grid cs-grid--3" style={{ marginTop: 20 }}>
            {section.highlights.map((h) => (
              <article className="cs-card" key={h.title}>
                <span className="cs-pillar-num">{h.num}</span>
                <h3 className="cs-card__title">{h.title}</h3>
                <p className="cs-card__body">{h.body}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    );
  }

  if (section.type === 'locations') {
    const regions = section.filterByRegion
      ? ['All', ...new Set(section.items.map((i) => i.region))]
      : [];
    const filtered =
      activeRegion === 'All'
        ? section.items
        : section.items.filter((i) => i.region === activeRegion);

    return (
      <section id={section.id} className="cs-section" data-reveal="">
        {header}
        {section.filterByRegion && (
          <div className="cs-tabs" role="group" aria-label="Filter cities by region">
            {regions.map((region) => (
              <button
                key={region}
                type="button"
                className="cs-tab-btn"
                aria-pressed={activeRegion === region}
                onClick={() => setActiveRegion(region)}
              >
                {region}
              </button>
            ))}
          </div>
        )}
        <div className={`cs-grid ${section.items.length === 4 ? 'cs-grid--2' : 'cs-grid--3'}`}>
          {filtered.map((loc) => (
            <article className="cs-card cs-city-card" key={loc.city}>
              <div className="cs-city-card__top">
                <span className="cs-card__eyebrow">{loc.region}</span>
                <span className="cs-badge">{loc.tag}</span>
              </div>
              <h3 className="cs-city-card__name">{loc.city}</h3>
              <p className="cs-card__body">{loc.body}</p>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (section.type === 'persona') {
    return (
      <section id={section.id} className="cs-section" data-reveal="">
        {header}
        <div className="cs-persona">
          <div className="cs-persona__body">
            <h3 className="cs-persona__name">{section.name}</h3>
            <p className="cs-persona__role">{section.role}</p>

            <div className="cs-persona__stats">
              {section.stats.map((st) => (
                <div key={st.label}>
                  <span className="case-meta__k">{st.label}</span>
                  <span className="case-meta__v">{st.value}</span>
                </div>
              ))}
            </div>

            <div className="cs-persona__bio">
              {section.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          {section.previewImage && (
            <button
              type="button"
              className="cs-visual-btn cs-persona__media"
              onClick={() =>
                onOpenLightbox({
                  src: section.previewImage,
                  alt: section.previewAlt,
                  title: `${section.name} — Original Persona Slide`,
                })
              }
              aria-label={`Inspect ${section.name} original slide`}
            >
              <img
                src={section.previewImage}
                alt={section.previewAlt}
                loading="lazy"
                width="1280"
                height="720"
              />
              <span className="cs-visual-zoom" aria-hidden="true">
                <ZoomIn size={15} />
                <span>View slide</span>
              </span>
            </button>
          )}
        </div>
      </section>
    );
  }

  if (section.type === 'tabbed-timeline') {
    const current = section.tabs[activeTab];
    return (
      <section id={section.id} className="cs-section" data-reveal="">
        {header}
        <div className="cs-tabs" role="group" aria-label={section.title}>
          {section.tabs.map((tab, idx) => (
            <button
              key={tab.id}
              type="button"
              className="cs-tab-btn"
              aria-pressed={activeTab === idx}
              onClick={() => setActiveTab(idx)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="cs-grid cs-grid--2" aria-live="polite">
          {current.phases.map((phase) => (
            <article className="cs-card" key={phase.period}>
              <span className="cs-pillar-num">{phase.period}</span>
              <h3 className="cs-card__title">{phase.title}</h3>
              <ul className="cs-list">
                {phase.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (section.type === 'table') {
    return (
      <section id={section.id} className="cs-section" data-reveal="">
        {header}
        {section.caption && <p className="cs-table-caption">{section.caption}</p>}
        <div className="cs-table-wrap" role="region" aria-label={section.title} tabIndex={0}>
          <table className="cs-table">
            <thead>
              <tr>
                {section.columns.map((col) => (
                  <th key={col} scope="col">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row, rIdx) => {
                const isTotal =
                  typeof row[0] === 'string' &&
                  row[0].toLowerCase().startsWith('total');
                return (
                  <tr key={rIdx} className={isTotal ? 'cs-table__total' : ''}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx}>{cell}</td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {section.footnote && <p className="cs-footnote">{section.footnote}</p>}
      </section>
    );
  }

  if (section.type === 'comparison') {
    return (
      <section id={section.id} className="cs-section" data-reveal="">
        {header}
        <div className="cs-table-wrap" role="region" aria-label={section.title} tabIndex={0}>
          <table className="cs-table cs-table--compare">
            <thead>
              <tr>
                <th scope="col">Dimension</th>
                <th scope="col">
                  <div>{section.leftTitle}</div>
                  <span className="cs-th-sub">{section.leftSub}</span>
                </th>
                <th scope="col">
                  <div>{section.rightTitle}</div>
                  <span className="cs-th-sub">{section.rightSub}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row) => (
                <tr key={row.aspect}>
                  <td className="cs-compare-aspect">{row.aspect}</td>
                  <td>{row.left}</td>
                  <td>{row.right}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  if (section.type === 'matrix') {
    return (
      <section id={section.id} className="cs-section" data-reveal="">
        {header}
        <div className="cs-grid cs-grid--2">
          {section.quadrants.map((q) => (
            <article className="cs-card cs-swot-card" key={q.title}>
              <div className="cs-swot-head">
                <span className="cs-swot-letter">{q.label}</span>
                <h3 className="cs-card__title" style={{ margin: 0 }}>
                  {q.title}
                </h3>
              </div>
              <ul className="cs-list">
                {q.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return null;
}

export default function CaseStudyPage({
  study,
  onNavigateHome,
  onNavigateStudy,
  onOpenLightbox,
}) {
  const [deckMode, setDeckMode] = useState('grid');
  const [slideIdx, setSlideIdx] = useState(0);

  // Reset slide explorer when switching case studies
  useEffect(() => {
    setSlideIdx(0);
    setDeckMode('grid');
  }, [study.slug]);

  const currentIndex = detailedCaseStudies.findIndex((s) => s.slug === study.slug);
  const prevStudy =
    detailedCaseStudies[(currentIndex - 1 + detailedCaseStudies.length) % detailedCaseStudies.length];
  const nextStudy = detailedCaseStudies[(currentIndex + 1) % detailedCaseStudies.length];

  const activeSlide = study.slides[slideIdx] || study.slides[0];

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  const goPrevSlide = () =>
    setSlideIdx((i) => (i - 1 + study.slides.length) % study.slides.length);
  const goNextSlide = () =>
    setSlideIdx((i) => (i + 1) % study.slides.length);

  return (
    <div
      className="cs-page"
      style={{
        '--cs-accent': study.accent,
        '--cs-accent-soft': study.accentSoft,
        '--cs-accent-border': study.accentBorder,
      }}
    >
      {/* Top sticky navigation bar */}
      <header className="cs-topbar">
        <div className="cs-topbar__inner">
          <button
            type="button"
            className="cs-back-btn"
            onClick={() => onNavigateHome('work')}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Case Studies</span>
          </button>

          <nav className="cs-switcher" aria-label="Switch project">
            {detailedCaseStudies.map((item) => (
              <a
                key={item.slug}
                href={`#/case-study/${item.slug}`}
                className={`cs-switcher__pill ${item.slug === study.slug ? 'is-active' : ''}`}
                aria-current={item.slug === study.slug ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateStudy(item.slug);
                }}
              >
                <span>{item.title}</span>
              </a>
            ))}
          </nav>

          <a
            href={study.pdfUrl}
            download
            className="pill-btn pill-btn--ghost cs-topbar__pdf"
          >
            <span>Download PDF</span>
            <span className="pill-btn__icon" aria-hidden="true">
              <Download size={14} />
            </span>
          </a>
        </div>
      </header>

      <main className="cs-main">
        {/* Hero */}
        <section className="cs-hero">
          <div className="container">
            <div className="cs-hero__grid">
              <div className="cs-hero__copy">
                <h1 id="case-study-heading" tabIndex={-1} className="cs-hero__title">
                  {study.titleMain}{' '}
                  <span className="serif-italic" style={{ color: 'var(--cs-accent)' }}>
                    {study.titleItalic}
                  </span>
                </h1>

                <p className="cs-hero__tagline">{study.tagline}</p>
                <p className="cs-hero__summary">{study.summary}</p>

                <div className="cs-hero__actions">
                  <button
                    type="button"
                    className="pill-btn pill-btn--rose"
                    onClick={(e) => scrollToSection(e, 'deck')}
                  >
                    <span>Explore {study.slideCount} slides</span>
                    <span className="pill-btn__icon" aria-hidden="true">
                      <Layers size={15} />
                    </span>
                  </button>
                  <a href={study.pdfUrl} download className="pill-btn pill-btn--ghost">
                    <span>Download PDF</span>
                    <span className="pill-btn__icon" aria-hidden="true">
                      <Download size={15} />
                    </span>
                  </a>
                </div>
              </div>

              <div className="cs-hero__media">
                <button
                  type="button"
                  className="cs-visual-btn"
                  onClick={() =>
                    onOpenLightbox({
                      src: study.coverImage,
                      alt: `${study.title} cover slide`,
                      title: `${study.title} — Cover Slide`,
                    })
                  }
                  aria-label={`Enlarge ${study.title} cover slide`}
                >
                  <img
                    src={study.coverImage}
                    alt={`${study.title} presentation cover`}
                    fetchPriority="high"
                    width="1280"
                    height="720"
                  />
                  <span className="cs-visual-zoom" aria-hidden="true">
                    <ZoomIn size={16} />
                    <span>Enlarge cover</span>
                  </span>
                </button>
              </div>
            </div>

            {/* Metadata strip */}
            <div className="cs-meta-strip">
              {study.meta.map((m) => (
                <div key={m.label}>
                  <span className="case-meta__k">{m.label}</span>
                  <span className="case-meta__v">{m.value}</span>
                </div>
              ))}
            </div>

            <p className="cs-credit">
              <strong>Credits:</strong> {study.author}
            </p>

            {/* Key highlights */}
            <div className="cs-highlights">
              {study.highlights.map((h) => (
                <div className="cs-highlight-card" key={h.label}>
                  <div className="cs-highlight-card__val">
                    {h.value}
                    {h.unit && <span> {h.unit}</span>}
                  </div>
                  <p className="cs-highlight-card__lbl">{h.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section jump nav */}
        <nav className="cs-toc" aria-label="Case study sections">
          <div className="container cs-toc__inner">
            {study.toc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="cs-toc__link"
                onClick={(e) => scrollToSection(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        {/* Modular narrative sections */}
        <div className="container cs-body">
          {study.sections.map((section, idx) => (
            <SectionBlock
              key={section.id || `${section.type}-${idx}`}
              section={section}
              onOpenLightbox={onOpenLightbox}
            />
          ))}

          {/* Full Original Deck Explorer */}
          <section id="deck" className="cs-section cs-deck-section" data-reveal="">
            <div className="cs-deck-head">
              <div>
                <span className="eyebrow">Original Deck Archive</span>
                <h2 className="cs-section__title">
                  All {study.slideCount} presentation{' '}
                  <span className="serif-italic" style={{ color: 'var(--cs-accent)' }}>
                    slides
                  </span>
                </h2>
                <p className="cs-section__intro">
                  Compressed WebP renders of every slide from the original PDF — fast to browse
                  on mobile and desktop, or grab the optimized PDF copy anytime.
                </p>
              </div>

              <div className="cs-deck-controls">
                <div className="cs-mode-toggle" role="group" aria-label="Slide view mode">
                  <button
                    type="button"
                    aria-pressed={deckMode === 'grid'}
                    onClick={() => setDeckMode('grid')}
                  >
                    <Grid2x2 size={15} aria-hidden="true" />
                    <span>Grid</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={deckMode === 'viewer'}
                    onClick={() => setDeckMode('viewer')}
                  >
                    <Layers size={15} aria-hidden="true" />
                    <span>Viewer</span>
                  </button>
                </div>
              </div>
            </div>

            {deckMode === 'viewer' ? (
              <div className="cs-slide-viewer">
                <div className="cs-slide-viewer__stage">
                  <button
                    type="button"
                    className="cs-visual-btn"
                    onClick={() =>
                      onOpenLightbox({
                        src: activeSlide.src,
                        alt: activeSlide.caption,
                        title: `${study.title} — Slide ${String(activeSlide.num).padStart(2, '0')}`,
                        note: activeSlide.caption,
                      })
                    }
                    aria-label={`Enlarge slide ${activeSlide.num}`}
                  >
                    <img
                      src={activeSlide.src}
                      alt={activeSlide.caption}
                      width="1280"
                      height="720"
                    />
                    <span className="cs-visual-zoom" aria-hidden="true">
                      <ZoomIn size={16} />
                      <span>Full screen</span>
                    </span>
                  </button>
                </div>

                <div className="cs-slide-viewer__bar">
                  <div>
                    <span className="cs-card__eyebrow">
                      SLIDE {String(activeSlide.num).padStart(2, '0')} / {String(study.slideCount).padStart(2, '0')}
                    </span>
                    <p className="cs-slide-viewer__cap">{activeSlide.caption}</p>
                  </div>
                  <div className="cs-slide-viewer__btns">
                    <button
                      type="button"
                      className="cs-icon-btn"
                      onClick={goPrevSlide}
                      aria-label="Previous slide"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      className="cs-icon-btn"
                      onClick={goNextSlide}
                      aria-label="Next slide"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="cs-deck-grid">
                {study.slides.map((slide) => (
                  <button
                    type="button"
                    key={slide.num}
                    className="cs-slide-tile"
                    onClick={() =>
                      onOpenLightbox({
                        src: slide.src,
                        alt: slide.caption,
                        title: `${study.title} — Slide ${String(slide.num).padStart(2, '0')}`,
                        note: slide.caption,
                      })
                    }
                    aria-label={`Open slide ${slide.num}: ${slide.caption}`}
                  >
                    <div className="cs-slide-tile__img">
                      <img
                        src={slide.src}
                        alt={slide.caption}
                        loading="lazy"
                        width="1280"
                        height="720"
                      />
                    </div>
                    <div className="cs-slide-tile__meta">
                      <span className="cs-slide-tile__num">
                        {String(slide.num).padStart(2, '0')}
                      </span>
                      <span className="cs-slide-tile__cap">{slide.caption}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Bottom PDF & Next/Previous Navigation */}
          <section className="cs-bottom-nav" aria-label="Case study pagination">
            <div className="cs-pdf-banner">
              <div>
                <span className="eyebrow">Take It Offline</span>
                <h2 className="cs-pdf-banner__title">Want the original formatted PDF?</h2>
                <p className="cs-pdf-banner__sub">
                  Web-optimized copy of the full {study.slideCount}-slide deck.
                </p>
              </div>
              <a href={study.pdfUrl} download className="pill-btn pill-btn--rose">
                <span>Download {study.pdfLabel}</span>
                <span className="pill-btn__icon" aria-hidden="true">
                  <Download size={15} />
                </span>
              </a>
            </div>

            <div className="cs-prev-next">
              <button
                type="button"
                className="cs-pn-card"
                onClick={() => onNavigateStudy(prevStudy.slug)}
              >
                <span className="cs-card__eyebrow">
                  <ArrowLeft size={13} aria-hidden="true" /> Previous
                </span>
                <span className="cs-pn-card__title">{prevStudy.title}</span>
                <span className="cs-pn-card__sub">{prevStudy.category}</span>
              </button>

              <button
                type="button"
                className="cs-pn-card cs-pn-card--right"
                onClick={() => onNavigateStudy(nextStudy.slug)}
              >
                <span className="cs-card__eyebrow">
                  Next <ArrowRight size={13} aria-hidden="true" />
                </span>
                <span className="cs-pn-card__title">{nextStudy.title}</span>
                <span className="cs-pn-card__sub">{nextStudy.category}</span>
              </button>
            </div>
          </section>
        </div>
      </main>

      <footer className="container site-footer" style={{ paddingBottom: 40 }}>
        <span>
          © {new Date().getFullYear()} {profile.name} — {profile.role}
        </span>
        <button
          type="button"
          className="cs-back-link"
          onClick={() => onNavigateHome('work')}
        >
          ← Return to portfolio case studies
        </button>
      </footer>
    </div>
  );
}
