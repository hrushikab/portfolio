import { useEffect, useState } from 'react';
import { ArrowRight, Menu } from 'lucide-react';
import { profile } from '../data/portfolioData';
import ModalDialog from './ModalDialog';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#impact', label: 'Impact' },
  { href: '#work', label: 'Work' },
  { href: '#global', label: 'Global' },
  { href: '#writing', label: 'Writing' },
];

export default function Navbar({ onOpenContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__inner">
          <a href="#top" className="brand-mark" aria-label="Hrushika Buchake Portfolio Home">
            <span>{profile.mark}</span>
            <span className="brand-mark__dot" aria-hidden="true" />
            <span className="brand-mark__sub">{profile.label}</span>
          </a>

          <div className="navbar__right">
            <nav aria-label="Primary navigation">
              <ul className="navbar__links">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              className="pill-btn pill-btn--light navbar__cta-desktop"
              onClick={onOpenContact}
            >
              <span>Get in touch</span>
              <span className="pill-btn__icon" aria-hidden="true">
                <ArrowRight size={15} />
              </span>
            </button>

            <button
              type="button"
              className="navbar__menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <ModalDialog
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        title="Navigate"
        subtitle={`${profile.name} — ${profile.role}`}
      >
        <div style={{ display: 'grid', gap: 10 }}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                padding: '14px 18px',
                borderRadius: 14,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--pink-border)',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span>{link.label}</span>
              <ArrowRight size={16} color="var(--pink-blush)" />
            </a>
          ))}
          <button
            type="button"
            className="pill-btn pill-btn--rose"
            style={{ justifyContent: 'space-between', marginTop: 8, width: '100%' }}
            onClick={() => {
              setMenuOpen(false);
              onOpenContact();
            }}
          >
            <span>Get in touch</span>
            <span className="pill-btn__icon" aria-hidden="true">
              <ArrowRight size={15} />
            </span>
          </button>
        </div>
      </ModalDialog>
    </>
  );
}
