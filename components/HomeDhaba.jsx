function ChulhaArt({ name }) {
  return (
    <svg className="dhaba-chulha" viewBox="0 0 60 55" width="60" height="55" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={name + "-clay"} x2="0" y2="1">
          <stop stopColor="#c15e32" /><stop offset="1" stopColor="#77351f" />
        </linearGradient>
        <linearGradient id={name + "-roti"} x2="0" y2="1">
          <stop stopColor="#ffe6a6" /><stop offset=".48" stopColor="#ffab58" /><stop offset="1" stopColor="#c46b29" />
        </linearGradient>
        <clipPath id={name + "-opening"}><path d="M20 48V40c0-6 4-9 10-9s10 3 10 9v8Z" /></clipPath>
      </defs>
      <g className="dhaba-clay">
        <path d="M9 47c1-7 3-15 7-20h28c4 5 6 13 7 20l4 3c-7 3-16 4-25 4S12 53 5 50Z" fill={`url(#${name}-clay)`} stroke="#5e2618" strokeWidth="1.6" />
        <path d="M13 33c9 3 25 3 34 0m-35 6 4 1m28 0 4-1M8 49c11 3 32 4 44 0" fill="none" stroke="#edb47b" strokeWidth="1.35" strokeLinecap="round" />
        <path d="M20 48V40c0-6 4-9 10-9s10 3 10 9v8Z" fill="#31110a" stroke="#edb47b" strokeWidth="1.25" />
      </g>
      <g clipPath={`url(#${name}-opening)`}>
        <g className="dhaba-illustrated-fire">
          <path d="M23 46c-2-4 3-6 3-10 2 1 2 5 3 4 1-2 3-4 2-8 4 3 4 6 3 9 2 0 3-1 3-3 3 3 2 7-1 9-4 2-10 2-13-1Z" fill="#ed792f" />
          <path d="M27 47c-2-2 1-4 3-7 0 2 2 3 3 2 2 2 1 5-1 6Z" fill="#ffe6a6" />
        </g>
      </g>
      <path className="dhaba-tawa" d="M10 24q20 3 40 0l-2 4c-10 4-26 4-36 0Z" fill="#29221d" stroke="#4a3328" strokeWidth="1.2" />
      <g className="dhaba-illustrated-roti">
        <path d="M7 20C7 14 17 9 29 9c13-1 23 4 24 10v3c-1 4-10 6-23 6S8 26 7 23Z" fill={`url(#${name}-roti)`} stroke="#9c4d21" strokeWidth="1.2" />
        <path d="M9 19c3-5 11-8 20-8 11-1 19 3 22 8-3 3-11 5-21 5s-18-2-21-5Z" fill="#edb060" />
        <path d="M13 19q5-4 14-5m6 0q8 0 13 4" fill="none" stroke="#ffe6a6" strokeWidth="1.2" strokeLinecap="round" />
        <path d="m19 19 3-1 3 1-2 2Zm11-4 2-1 2 1-1 2Zm3 6 3-1 2 1-2 1Zm8-3 2-1 3 1-1 2Z" fill="#a95122" />
      </g>
    </svg>
  );
}

function DhabaSeal() {
  return (
    <div className="dhaba-seal" aria-hidden="true">
      <svg viewBox="0 0 120 120" width="120" height="120">
        <defs>
          <path id="dhaba-seal-name" d="M16 62a44 44 0 0 1 88 0" />
          <path id="dhaba-seal-caption" d="M12 60a48 48 0 0 0 96 0" />
        </defs>
        <circle cx="60" cy="60" r="56" className="dhaba-seal-disc" />
        <circle cx="60" cy="60" r="51.5" fill="none" className="dhaba-seal-ring" strokeDasharray="1 2.2" />
        <circle cx="60" cy="60" r="33" fill="none" className="dhaba-seal-ring" />
        <path d="m17 57 3 3-3 3-3-3Zm86 0 3 3-3 3-3-3Z" className="dhaba-seal-diamonds" />
        <text className="dhaba-seal-name"><textPath href="#dhaba-seal-name" startOffset="50%">Bijainagar Dhaba</textPath></text>
        <text className="dhaba-seal-caption"><textPath href="#dhaba-seal-caption" startOffset="50%">ROOTED IN TRADITION</textPath></text>
      </svg>
      <ChulhaArt name="dhaba-seal-art" />
    </div>
  );
}

export default function HomeDhaba() {
  return (
    <section className="signature dhaba-live" aria-labelledby="signature-heading">
      <div className="signature-photo">
        <div className="dhaba-cooking">
          <img src="assets/images/moti-roti.webp" alt="A thick Moti Roti browning on a tawa" width="1280" height="1024" loading="lazy" />
          <div className="dhaba-effect-viewport" aria-hidden="true">
            <div className="dhaba-photo-space">
              <i className="dhaba-wisp" /><i className="dhaba-wisp" />
              <i className="dhaba-firelight" />
            </div>
          </div>
        </div>
      </div>
      <div className="dhaba-boundary" aria-hidden="true"><i /><i /><i /><i /></div>
      <DhabaSeal />
      <div className="wrap">
        <div className="signature-copy">
          <div className="eyebrow"><i aria-hidden="true" />Our signature experience</div>
          <h2 id="signature-heading"><span>Bijainagar</span><br /><span><em>Dhaba</em><sup>®</sup></span></h2>
          <p>Thick, golden Moti Roti and traditional keldi cooking bring the warmth of a Rajasthani dhaba to your celebration.</p>
          <a className="button dhaba-discover" href="services.html#dhaba">
            <ChulhaArt name="dhaba-button-art" />
            <span>Discover the Dhaba</span>
            <svg className="icon dhaba-arrow" aria-hidden="true"><use href="#arrow" /></svg>
          </a>
        </div>
      </div>
      <button className="dhaba-motion-toggle" type="button" aria-label="Pause cooking animations" hidden>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path className="dhaba-pause-icon" d="M7 5v10m6-10v10" />
          <path className="dhaba-play-icon" d="m8 5 7 5-7 5Z" />
        </svg>
      </button>
    </section>
  );
}
