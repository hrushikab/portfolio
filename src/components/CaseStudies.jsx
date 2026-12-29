import { useState } from 'react';
import { ArrowRight, Download, ExternalLink } from 'lucide-react';
import { exactallyCaseStudy, kaliCaseStudy } from '../data/portfolioData';
import { detailedCaseStudies } from '../data/caseStudiesData';
import { useCountUp } from '../hooks/useMotion';

function ExactallyMetric({ target, suffix, label }) {
  const { ref, value } = useCountUp(target, { duration: 1100 });
  return (
    <div ref={ref}>
      <span className="exactally-overlay-stat__val">
        {value}
        {suffix}
      </span>
      <span className="exactally-overlay-stat__lbl">{label}</span>
    </div>
  );
}

export default function CaseStudies({ onOpenLightbox, onOpenCaseStudy }) {
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = kaliCaseStudy.strategySteps[activeStep];

  return (
    <section id="work" className="section section--bordered">
      <div className="container">
        <div className="section-header" data-reveal="">
          <div>
            <span className="eyebrow">Selected Work</span>
            <h2 className="section-title">
              Case{' '}
              <span className="serif-italic" style={{ color: 'var(--pink-blush)' }}>
                studies
              </span>
            </h2>
          </div>
          <p className="section-lead">
            From luxury house building and omnichannel storytelling to B2B digital
            presence and growth campaigns.
          </p>
        </div>

        {/* CASE STUDY 01 — KĀLI INDIA */}
        <article className="case-shell" data-reveal="">
          <div className="case-hero-grid">
            <div>
              <span className="eyebrow">{kaliCaseStudy.number}</span>
              <h3 className="section-title" style={{ marginTop: 12 }}>
                {kaliCaseStudy.title}
              </h3>
              <p className="section-lead" style={{ marginTop: 16 }}>
                {kaliCaseStudy.tagline}
              </p>

              <div className="case-meta">
                <div>
                  <span className="case-meta__k">ROLE</span>
                  <span className="case-meta__v">{kaliCaseStudy.role}</span>
                </div>
                <div>
                  <span className="case-meta__k">SCOPE</span>
                  <span className="case-meta__v">{kaliCaseStudy.scope}</span>
                </div>
              </div>
            </div>

            <div className="case-artwork-grid">
              <button
                type="button"
                className="case-img-btn"
                style={{ minHeight: 320 }}
                onClick={() =>
                  onOpenLightbox({
                    src: kaliCaseStudy.gallery[2].src,
                    alt: kaliCaseStudy.gallery[2].alt,
                    title: 'Kāli India — Brand World Illustration',
                  })
                }
                aria-label="Enlarge Kāli India brand world illustration"
              >
                <img
                  src={kaliCaseStudy.gallery[2].src}
                  alt={kaliCaseStudy.gallery[2].alt}
                  loading="lazy"
                  width="667"
                  height="1000"
                />
              </button>

              <div className="case-artwork-stack">
                <button
                  type="button"
                  className="case-img-btn"
                  style={{ aspectRatio: '4 / 5' }}
                  onClick={() =>
                    onOpenLightbox({
                      src: kaliCaseStudy.gallery[0].src,
                      alt: kaliCaseStudy.gallery[0].alt,
                      title: 'Kāli India — Campaign Imagery',
                    })
                  }
                  aria-label="Enlarge Kāli India handbag campaign photo"
                >
                  <img
                    src={kaliCaseStudy.gallery[0].src}
                    alt={kaliCaseStudy.gallery[0].alt}
                    loading="lazy"
                    width="540"
                    height="675"
                  />
                </button>
                <button
                  type="button"
                  className="case-img-btn"
                  style={{ aspectRatio: '4 / 5' }}
                  onClick={() =>
                    onOpenLightbox({
                      src: kaliCaseStudy.gallery[1].src,
                      alt: kaliCaseStudy.gallery[1].alt,
                      title: 'Kāli India — Editorial Product Frame',
                    })
                  }
                  aria-label="Enlarge Kāli India miniature handbag photo"
                >
                  <img
                    src={kaliCaseStudy.gallery[1].src}
                    alt={kaliCaseStudy.gallery[1].alt}
                    loading="lazy"
                    width="516"
                    height="644"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Strategy Block (PDF p06) */}
          <div className="strategy-block">
            <h4 className="sub-heading">{kaliCaseStudy.strategyTitle}</h4>
            <div className="strategy-cards" role="group" aria-label="Kāli India strategy phases">
              {kaliCaseStudy.strategySteps.map((step, idx) => (
                <button
                  type="button"
                  key={step.num}
                  className="strategy-card"
                  aria-pressed={activeStep === idx}
                  onClick={() => setActiveStep(idx)}
                >
                  <span className="strategy-card__num">{step.num}</span>
                  <span className="strategy-card__title">{step.title}</span>
                  <span className="strategy-card__desc">{step.description}</span>
                </button>
              ))}
            </div>
            <div className="strategy-detail-panel" aria-live="polite">
              <span className="strategy-detail-panel__badge">Phase {currentStep.num}</span>
              <span>{currentStep.detail}</span>
            </div>
          </div>

          {/* Omnichannel Pillars (PDF p07) */}
          <div className="strategy-block">
            <h4 className="sub-heading">{kaliCaseStudy.activationTitle}</h4>
            <div className="pillars-grid">
              {kaliCaseStudy.pillars.map((pillar) => (
                <article className="pillar-card" key={pillar.num}>
                  <div
                    className={`pillar-card__media ${
                      pillar.isCutout ? 'pillar-card__media--cutout' : ''
                    }`}
                  >
                    <span className="pillar-card__num">{pillar.num}</span>
                    <img
                      src={pillar.image}
                      alt={pillar.alt}
                      loading="lazy"
                      width="600"
                      height="450"
                    />
                  </div>
                  <div className="pillar-card__body">
                    <h5 className="pillar-card__title">{pillar.title}</h5>
                    <p className="pillar-card__sub">{pillar.subtitle}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Digital Growth Strip (Case Study 02 / PDF p08) */}
          <div className="growth-strip">
            <div>
              <span className="eyebrow">{kaliCaseStudy.digitalGrowth.eyebrow}</span>
              <h4
                className="sub-heading"
                style={{ marginTop: 10, marginBottom: 8 }}
              >
                {kaliCaseStudy.digitalGrowth.title}
              </h4>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                {kaliCaseStudy.digitalGrowth.description}
              </p>
              <div className="tag-row">
                {kaliCaseStudy.digitalGrowth.channels.split(' / ').map((tag) => (
                  <span className="tag-chip" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="growth-strip__stat">
              <div className="growth-strip__mark">
                <img
                  src={kaliCaseStudy.digitalGrowth.mark}
                  alt="Pinterest mark"
                  loading="lazy"
                  width="58"
                  height="58"
                />
              </div>
              <div>
                <div className="growth-strip__big">
                  {kaliCaseStudy.digitalGrowth.metric}
                </div>
                <div className="growth-strip__lbl">
                  {kaliCaseStudy.digitalGrowth.metricLabel}
                </div>
                <div className="growth-strip__lbl" style={{ color: 'var(--pink-rose)', fontWeight: 600 }}>
                  {kaliCaseStudy.digitalGrowth.timeframe}
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* CASE STUDY 03 — EXACTALLY SOLUTIONS (PDF p09) */}
        <article className="case-shell" data-reveal="">
          <div className="case-hero-grid" style={{ alignItems: 'end' }}>
            <div>
              <span className="eyebrow">{exactallyCaseStudy.number}</span>
              <h3 className="section-title" style={{ marginTop: 12 }}>
                {exactallyCaseStudy.title}
              </h3>
              <p className="section-lead" style={{ marginTop: 14 }}>
                {exactallyCaseStudy.description}
              </p>
              <div className="tag-row">
                {exactallyCaseStudy.tags.map((tag) => (
                  <span className="tag-chip" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ justifySelf: 'start' }}>
              <a
                href={exactallyCaseStudy.url}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn pill-btn--ghost"
              >
                <span>Visit {exactallyCaseStudy.urlLabel}</span>
                <span className="pill-btn__icon" aria-hidden="true">
                  <ExternalLink size={15} />
                </span>
              </a>
            </div>
          </div>

          <div className="exactally-grid">
            <button
              type="button"
              className="exactally-site-card"
              onClick={() =>
                onOpenLightbox({
                  src: exactallyCaseStudy.siteImage,
                  alt: 'ExacTally Solutions website screenshot built from scratch',
                  title: 'ExacTally Solutions — Website Preview',
                })
              }
              aria-label="Enlarge ExacTally Solutions website preview"
            >
              <img
                src={exactallyCaseStudy.siteImage}
                alt="ExacTally Solutions website homepage"
                loading="lazy"
                width="1128"
                height="443"
              />
              <div className="exactally-overlay-stat">
                <ExactallyMetric
                  target={exactallyCaseStudy.metrics[0].target}
                  suffix={exactallyCaseStudy.metrics[0].suffix}
                  label={exactallyCaseStudy.metrics[0].label}
                />
              </div>
            </button>

            <button
              type="button"
              className="exactally-site-card"
              onClick={() =>
                onOpenLightbox({
                  src: exactallyCaseStudy.teamImage,
                  alt: 'Team and event community photo for ExacTally Solutions',
                  title: 'ExacTally Solutions — Event Presence',
                })
              }
              aria-label="Enlarge ExacTally Solutions event photo"
            >
              <img
                src={exactallyCaseStudy.teamImage}
                alt="Group photo from an ExacTally Solutions event"
                loading="lazy"
                width="631"
                height="1000"
                style={{ objectPosition: '50% 30%', maxHeight: 340 }}
              />
              <div className="exactally-overlay-stat">
                <ExactallyMetric
                  target={exactallyCaseStudy.metrics[1].target}
                  suffix={exactallyCaseStudy.metrics[1].suffix}
                  label={exactallyCaseStudy.metrics[1].label}
                />
              </div>
            </button>
          </div>
        </article>

        {/* FEATURED PROJECTS */}
        <div className="cs-directory" data-reveal="">
          <div className="cs-directory__head">
            <div>
              <span className="eyebrow">Strategy Decks</span>
              <h3 className="sub-heading" style={{ marginTop: 10, marginBottom: 6 }}>
                Featured{' '}
                <span className="serif-italic" style={{ color: 'var(--pink-blush)' }}>
                  projects
                </span>
              </h3>
            </div>
          </div>

          <div className="cs-directory__grid">
            {detailedCaseStudies.map((study) => (
              <article
                className="cs-dir-card"
                key={study.slug}
                style={{
                  '--cs-accent': study.accent,
                  '--cs-accent-soft': study.accentSoft,
                  '--cs-accent-border': study.accentBorder,
                }}
              >
                <a
                  href={`#/case-study/${study.slug}`}
                  className="cs-dir-card__media"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenCaseStudy(study.slug);
                  }}
                  aria-label={`Open ${study.title}`}
                >
                  <img
                    src={study.coverImage}
                    alt={`${study.title} cover`}
                    loading="lazy"
                    width="1280"
                    height="720"
                  />
                </a>

                <div className="cs-dir-card__body">
                  <h4 className="cs-dir-card__title" style={{ marginTop: 0 }}>
                    {study.title}
                  </h4>
                  <p className="cs-dir-card__cat">{study.category}</p>

                  <div className="cs-dir-card__actions">
                    <a
                      href={`#/case-study/${study.slug}`}
                      className="pill-btn pill-btn--rose"
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenCaseStudy(study.slug);
                      }}
                    >
                      <span>Explore</span>
                      <span className="pill-btn__icon" aria-hidden="true">
                        <ArrowRight size={15} />
                      </span>
                    </a>

                    <a
                      href={study.pdfUrl}
                      download
                      className="cs-dir-pdf-link"
                      aria-label={`Download ${study.title} PDF`}
                    >
                      <Download size={14} aria-hidden="true" />
                      <span>PDF</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
