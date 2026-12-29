import { ArrowRight, ArrowUp, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function ContactFooter({ onOpenContact }) {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-card" data-reveal="">
          <div>
            <span className="eyebrow">Contact</span>
            <h2 className="contact-title">
              Let&apos;s build
              <br />
              <span className="serif-italic" style={{ color: 'var(--pink-blush)' }}>
                something memorable.
              </span>
            </h2>

            <div className="contact-actions">
              <button
                type="button"
                className="pill-btn pill-btn--light"
                onClick={onOpenContact}
              >
                <span>Draft an inquiry note</span>
                <span className="pill-btn__icon" aria-hidden="true">
                  <ArrowRight size={15} />
                </span>
              </button>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="Hrushika Buchake on LinkedIn"
              >
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="social-pill"
                aria-label={`Email ${profile.email}`}
              >
                <Mail size={16} aria-hidden="true" />
                <span>{profile.email}</span>
              </a>
            </div>

            <div className="contact-identity">
              <span className="contact-identity__name">{profile.name}</span>
              <span className="contact-identity__role">{profile.role}</span>
              <span className="contact-identity__loc">{profile.location}</span>
            </div>
          </div>

          <div className="contact-visual">
            <div className="contact-avatar-frame">
              <img
                src={profile.deskAvatar}
                alt="Pixel art illustration of Hrushika Buchake working at her desk"
                loading="lazy"
                width="448"
                height="430"
              />
            </div>
          </div>
        </div>

        <footer className="site-footer">
          <span>
            {profile.mark} &bull; {profile.name} &mdash; {profile.role}
          </span>

          <div className="footer-socials" aria-label="Social links">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
            >
              <Linkedin size={14} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <span className="footer-social-sep" aria-hidden="true">&middot;</span>
            <a
              href={`mailto:${profile.email}`}
              className="footer-social-link"
            >
              <Mail size={14} aria-hidden="true" />
              <span>{profile.email}</span>
            </a>
          </div>

          <a
            href="#top"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </a>
        </footer>
      </div>
    </section>
  );
}
