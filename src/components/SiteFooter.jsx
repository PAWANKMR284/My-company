import { Link } from "react-router-dom";
import { Brand } from "./Brand";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Brand />
          <p>
            Thoughtful software for a<br />
            world in motion.
          </p>
        </div>
        <div className="footer-links-block">
          <p className="footer-label">Explore</p>
          <nav aria-label="Footer navigation">
            <Link to="/#about">About</Link>
            <Link to="/#services">Services</Link>
            <Link to="/service-areas">Service areas</Link>
            <Link to="/#work">Work</Link>
            <Link to="/#contact">Contact</Link>
          </nav>
        </div>
        <div className="footer-contact-block">
          <p className="footer-label">Start a conversation</p>
          <a className="footer-email" href="mailto:pwnkumar284@gmail.com">
            pwnkumar284@gmail.com <span>↗</span>
          </a>
        </div>
        <div className="footer-social-block">
          <p className="footer-label">Follow Empistotech</p>
          <p className="footer-social-copy">
            Follow our latest work and updates.
          </p>
          <nav className="footer-social-links" aria-label="Social media">
            <a
              href="https://www.linkedin.com/company/empistotech/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Empistotech on LinkedIn (opens in a new tab)"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.4h2.67ZM7 8.22a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1ZM18.34 18h-2.67v-4.18c0-1-.02-2.29-1.4-2.29s-1.61 1.1-1.61 2.22V18H10V9.4h2.56v1.18h.04a2.8 2.8 0 0 1 2.52-1.39c2.7 0 3.2 1.78 3.2 4.1Z" />
              </svg>
              <span>LinkedIn</span>
              <span className="footer-social-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
            <a
              href="https://www.instagram.com/empistotech"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Empistotech on Instagram (opens in a new tab)"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle cx="17.5" cy="6.5" r="1.25" />
              </svg>
              <span>Instagram</span>
              <span className="footer-social-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </nav>
        </div>
      </div>
      <div className="footer-bottom">
        <small>© 2026 Empistotech. All rights reserved.</small>
        <span>Built with care in India</span>
        <a className="back-to-top" href="#top" aria-label="Back to top">
          ↑ <span>Back to top</span>
        </a>
      </div>
    </footer>
  );
}
