import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { heroDisciplines, marqueeItems, profile } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/useMotion';

export default function Hero({ onOpenContact }) {
  const [paused, setPaused] = useState(false);
  const portraitRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const node = portraitRef.current;
        if (node) {
          const offset = Math.min(window.scrollY * 0.06, 26);
          node.style.transform = `translate3d(0, ${offset}px, 0) scale(1.06)`;
        }
        raf = 0;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section id="top" className="hero-wrapper" aria-label="Introduction">
      <div className="hero-shell">
        <div className="hero-stage">
          <div className="hero-stage__ambient" aria-hidden="true" />

          {/* Main hero editorial layout (zero text covering face) */}
          <div className="hero-grid">
            <div className="hero-copy-col">
              <p className="hero-eyebrow hero-animate hero-animate--d1">
                {profile.heroEyebrow}
              </p>
              <h1 className="hero-title hero-animate hero-animate--d2">
                {profile.heroTitleTop}
                <br />
                <span className="hero-title__accent">{profile.heroTitleBottom}</span>
              </h1>

              <aside className="hero-aside hero-animate hero-animate--d3" aria-label="Positioning statement">
                <p className="hero-aside__title">{profile.heroTagline}</p>
                <p className="hero-aside__copy">{profile.heroSubcopy}</p>
              </aside>

              <div className="hero-actions hero-animate hero-animate--d3">
                <a href="#work" className="pill-btn pill-btn--rose">
                  <span>Explore Case Studies</span>
                  <span className="pill-btn__icon" aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                </a>
                <button
                  type="button"
                  className="pill-btn pill-btn--ghost"
                  onClick={onOpenContact}
                >
                  <span>Let&apos;s connect</span>
                  <span className="pill-btn__icon" aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                </button>
              </div>
            </div>

            {/* Arched Portrait centerpiece inspired by PDF page 1 + reference hero */}
            <div className="hero-portrait-wrap">
              <div className="hero-portrait-arch hero-animate hero-animate--d2">
                <img
                  ref={portraitRef}
                  src={profile.heroPortrait}
                  alt="Hrushika Buchake portrait in an architectural atrium"
                  width="605"
                  height="795"
                  fetchpriority="high"
                  style={{ transform: 'scale(1.06)', willChange: 'transform' }}
                />
              </div>
            </div>
          </div>

          {/* #01 - #04 discipline strip matching reference bottom bar */}
          <div className="hero-disciplines hero-animate hero-animate--d4">
            {heroDisciplines.map((item) => (
              <div className="hero-discipline" key={item.num}>
                <span className="hero-discipline__num">{item.num}</span>
                <span className="hero-discipline__title">{item.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Rounded dark brand strip right under the hero */}
        <div className="marquee-band" aria-label="Featured brands, press, and institutions">
          <p className="marquee-band__label">
            Brands, Press &amp; Institutions Featured
          </p>

          <div className="marquee-viewport">
            <div className={`marquee-track ${paused ? 'is-paused' : ''}`}>
              {[...marqueeItems, ...marqueeItems].map((item, idx) => (
                <div
                  className="marquee-item"
                  key={`${item.name}-${idx}`}
                  aria-hidden={idx >= marqueeItems.length}
                >
                  <span className="marquee-item__dot" aria-hidden="true" />
                  <span>{item.name}</span>
                  <span className="marquee-item__kind">{item.kind}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="marquee-toggle"
            onClick={() => setPaused((prev) => !prev)}
            aria-label={paused ? 'Play brand ticker' : 'Pause brand ticker'}
            title={paused ? 'Play brand ticker' : 'Pause brand ticker'}
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        </div>
      </div>
    </section>
  );
}
