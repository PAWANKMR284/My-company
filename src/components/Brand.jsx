import sofinfotechMark from "../assets/sofinfotech-mark.svg";

export function Brand({ className = "" }) {
  return (
    <a
      className={`brand ${className}`.trim()}
      href="#top"
      aria-label="Sofinfotech — Nurturing Future Innovation"
    >
      <img className="brand-mark" src={sofinfotechMark} alt="" />
      <span className="brand-copy">
        <span className="brand-name">Sofinfotech</span>
        <span className="brand-tagline">Nurturing Future Innovation...</span>
      </span>
    </a>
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
