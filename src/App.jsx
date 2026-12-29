import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Check, Copy } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ImpactSection from './components/ImpactSection';
import CaseStudies from './components/CaseStudies';
import CaseStudyPage from './components/CaseStudyPage';
import ConceptsAndEvents from './components/ConceptsAndEvents';
import GlobalAndWriting from './components/GlobalAndWriting';
import ContactFooter from './components/ContactFooter';
import ModalDialog from './components/ModalDialog';
import { useRevealObserver, useScrollProgressFallback } from './hooks/useMotion';
import { profile } from './data/portfolioData';
import { getCaseStudyBySlug } from './data/caseStudiesData';

function parseRouteFromHash() {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#\/case-study\/([a-z0-9-]+)$/);
  return match && getCaseStudyBySlug(match[1]) ? match[1] : null;
}

const DEFAULT_TITLE = 'H / B• Hrushika Buchake';

export default function App() {
  const progressRef = useRef(null);
  const [activeSlug, setActiveSlug] = useState(parseRouteFromHash);
  const [lightbox, setLightbox] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);

  // Frontend-only inquiry note builder state
  const [senderName, setSenderName] = useState('');
  const [brandOrRole, setBrandOrRole] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const activeStudy = activeSlug ? getCaseStudyBySlug(activeSlug) : null;

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const closeContact = useCallback(() => setContactOpen(false), []);

  useScrollProgressFallback(progressRef);
  useRevealObserver(activeSlug || 'home');

  useEffect(() => {
    document.title = activeStudy
      ? `${activeStudy.title} — Case Study | ${profile.name}`
      : DEFAULT_TITLE;
  }, [activeStudy]);

  useEffect(() => {
    const onHashChange = () => {
      const h = window.location.hash;
      const slug = parseRouteFromHash();
      if (slug) {
        setActiveSlug(slug);
      } else if (!h || h === '#' || h === '#top' || h === '#about' || h === '#impact' || h === '#work' || h === '#global' || h === '#writing' || h === '#contact') {
        setActiveSlug(null);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateWithTransition = useCallback((nextSlug, scrollTargetId = null) => {
    const nextHash = nextSlug ? `#/case-study/${nextSlug}` : scrollTargetId ? `#${scrollTargetId}` : '#top';
    const apply = () => {
      flushSync(() => {
        setActiveSlug(nextSlug);
      });
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      if (nextSlug) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (scrollTargetId) {
        requestAnimationFrame(() => {
          const target = document.getElementById(scrollTargetId);
          if (target) {
            target.scrollIntoView({ behavior: 'instant' });
          } else {
            window.scrollTo({ top: 0, behavior: 'instant' });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };

    const focusHeading = () => {
      if (nextSlug) {
        document.getElementById('case-study-heading')?.focus({ preventScroll: true });
      } else {
        document.getElementById(scrollTargetId || 'top')?.focus?.({ preventScroll: true });
      }
    };

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || prefersReduced) {
      apply();
      focusHeading();
      return;
    }

    const transition = document.startViewTransition(() => {
      apply();
    });
    transition.finished.finally(focusHeading);
  }, []);

  const openCaseStudy = useCallback(
    (slug) => navigateWithTransition(slug),
    [navigateWithTransition]
  );

  const navigateHome = useCallback(
    (sectionId = 'work') => navigateWithTransition(null, sectionId),
    [navigateWithTransition]
  );

  const handleCopyDraft = async (e) => {
    e.preventDefault();
    const note = [
      `Hi ${profile.name},`,
      '',
      message.trim() || 'I came across your Brand & Digital Marketing portfolio and would love to connect.',
      '',
      `Best,`,
      senderName.trim() || '[Your Name]',
      brandOrRole.trim() ? brandOrRole.trim() : '',
    ]
      .filter((line, i, arr) => !(line === '' && i === arr.length - 1))
      .join('\n');

    try {
      await navigator.clipboard.writeText(note);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />

      {activeStudy ? (
        <CaseStudyPage
          study={activeStudy}
          onNavigateHome={navigateHome}
          onNavigateStudy={openCaseStudy}
          onOpenLightbox={setLightbox}
        />
      ) : (
        <>
          <Navbar onOpenContact={() => setContactOpen(true)} />

          <main>
            <Hero onOpenContact={() => setContactOpen(true)} />
            <AboutSection onOpenLightbox={setLightbox} />
            <ImpactSection />
            <CaseStudies
              onOpenLightbox={setLightbox}
              onOpenCaseStudy={openCaseStudy}
            />
            <ConceptsAndEvents onOpenCaseStudy={openCaseStudy} />
            <GlobalAndWriting onOpenLightbox={setLightbox} />
            <ContactFooter onOpenContact={() => setContactOpen(true)} />
          </main>
        </>
      )}

      {/* Lightbox Modal for Portfolio Artwork & Photos */}
      <ModalDialog
        isOpen={Boolean(lightbox)}
        onClose={closeLightbox}
        title={lightbox?.title || 'Preview'}
        subtitle={lightbox?.note}
      >
        {lightbox && (
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="lightbox-img"
          />
        )}
      </ModalDialog>

      {/* Frontend-only Inquiry Note Modal (No backend / no invented email) */}
      <ModalDialog
        isOpen={contactOpen}
        onClose={closeContact}
        title="Let's build something memorable."
        subtitle={`${profile.name} — ${profile.role} · ${profile.location}`}
      >
        <p className="form-notice">
          Frontend-only portfolio: draft a note below to copy it, or reach out directly via{' '}
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--pink-blush)', textDecoration: 'underline' }}
          >
            LinkedIn
          </a>{' '}
          or{' '}
          <a
            href={`mailto:${profile.email}`}
            style={{ color: 'var(--pink-blush)', textDecoration: 'underline' }}
          >
            {profile.email}
          </a>
          .
        </p>

        <form onSubmit={handleCopyDraft}>
          <div className="form-field">
            <label htmlFor="inq-name">Your name</label>
            <input
              id="inq-name"
              type="text"
              placeholder="e.g. Creative Director / Founder"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="inq-brand">Brand or company (optional)</label>
            <input
              id="inq-brand"
              type="text"
              placeholder="Brand, house, or agency"
              value={brandOrRole}
              onChange={(e) => setBrandOrRole(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="inq-msg">Project or collaboration note</label>
            <textarea
              id="inq-msg"
              rows={4}
              placeholder="Tell Hrushika about the brand world, campaign, or role you have in mind..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button type="submit" className="pill-btn pill-btn--rose">
            <span>{copied ? 'Note copied to clipboard' : 'Copy drafted note'}</span>
            <span className="pill-btn__icon" aria-hidden="true">
              {copied ? <Check size={15} /> : <Copy size={15} />}
            </span>
          </button>

          {copied && (
            <div className="toast-success" role="status">
              <Check size={15} />
              <span>Ready to paste and send — no backend needed.</span>
            </div>
          )}
        </form>
      </ModalDialog>
    </>
  );
}
