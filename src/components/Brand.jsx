import { Link } from "react-router-dom";

export function Brand({ className = "" }) {
  return (
    <Link
      className={`brand ${className}`.trim()}
      to="/#top"
      aria-label="Empistotech — Nurturing Future Innovation"
    >
      <span className="brand-copy">
        <img className="brand-logo" src="/empistotech-logo.svg" alt="Empistotech" />
        <span className="brand-tagline">Nurturing Future Innovation...</span>
      </span>
    </Link>
  );
}

export function Eyebrow({ children, line = false }) {
  return (
    <p className="eyebrow">
      {line && <span className="eyebrow-line" />}
      {children}
    </p>
  );
}

export function TextLink({ children, className = "", href = "#contact" }) {
  return (
    <a className={`text-link ${className}`.trim()} href={href}>
      {children} <span>↗</span>
    </a>
  );
}
