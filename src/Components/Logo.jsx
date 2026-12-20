// The iTravel logo: a gold compass-star mark inside a thin ring, beside
// the italic wordmark and a small tagline.
// size: "header" (top bar) or "footer" (large version).

export function LogoMark({ className = "logo-mark" }) {
  return (
    <svg className={className} viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="20.5" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle
        cx="22"
        cy="22"
        r="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeDasharray="1 3"
      />
      <path
        className="logo-mark-star"
        d="M22 8 L24.2 19.8 L36 22 L24.2 24.2 L22 36 L19.8 24.2 L8 22 L19.8 19.8 Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Logo({ size = "header", tagline = "MEMOIRS · JOURNEYS" }) {
  return (
    <span className={`logo logo-${size}`}>
      <LogoMark />
      <span className="logo-text">
        <span className="logo-word">iTravel</span>
        {tagline && <span className="logo-tagline">{tagline}</span>}
      </span>
    </span>
  );
}

export default Logo;
