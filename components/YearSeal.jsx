export default function YearSeal({ idPrefix = "badge", className = "year-seal" }) {
  return (
    <a className={className} href="journey.html" aria-label="Discover our journey since 1999">
      <svg className="seal-ring" viewBox="0 0 150 150" aria-hidden="true">
        <defs>
          <path id={idPrefix + "-top"} d="M22 75a53 53 0 1 1 106 0" />
          <path id={idPrefix + "-base"} d="M15 75a60 60 0 0 0 120 0" />
        </defs>
        <circle cx="75" cy="75" r="69" stroke="#922409" fill="#ffedc6" strokeWidth="1.35" />
        <circle cx="75" cy="75" r="65.5" stroke="#ad4725" fill="none" strokeWidth=".9" strokeDasharray="1 2" />
        <circle cx="75" cy="75" r="47.8" stroke="#aa431e" fill="none" strokeWidth=".75" />
        <text><textPath href={"#" + idPrefix + "-top"} startOffset="50%">GAURAV CATERS</textPath></text>
        <text><textPath href={"#" + idPrefix + "-base"} startOffset="50%">RAJASTHAN</textPath></text>
        <path fill="#ba3915" d="M18 69 Q19 75 24 76 Q19 77 18 83 Q17 77 12 76 Q17 75 18 69Z M132 69 Q133 75 138 76 Q133 77 132 83 Q131 77 126 76 Q131 75 132 69Z" />
      </svg>
      <span><em>Since</em><strong>1999</strong></span>
    </a>
  );
}
