import YearSeal from "./YearSeal";

const destinations = [
  { name: "India", event: "Bijainagar, Rajasthan", art: "india", alt: "Painted Rajasthani palace with flowering gardens" },
  { name: "Nepal", event: "Hyatt Regency, Kathmandu", art: "nepal", alt: "Painted Nepalese pagoda in front of the Himalayas" },
  { name: "Sri Lanka", event: "Colombo wedding", art: "sri-lanka", alt: "Painted Colombo skyline with the Lotus Tower" },
  { name: "Mauritius", event: "Donear Group wedding", art: "mauritius", alt: "Painted Mauritian coastline with a mountain and palms" },
];

function Compass() {
  return (
    <svg className="journey-compass" viewBox="0 0 42 42" width="42" height="42" aria-hidden="true" focusable="false">
      <defs><linearGradient id="journey-brass" x2="1" y2="1"><stop stopColor="#edc880" /><stop offset="1" stopColor="#8b5527" /></linearGradient></defs>
      <path d="M18 6V3h6v3" fill="#edc880" stroke="#8b5527" strokeWidth="1.2" />
      <circle cx="21" cy="22" r="17" fill="url(#journey-brass)" stroke="#6f421e" strokeWidth="1" />
      <circle cx="21" cy="22" r="13" fill="#fff6e4" stroke="#b88a3f" strokeWidth="1.1" />
      <path d="M21 10v4m12 8h-4m-8 12v-4M9 22h4m.4-7.6 2.4 2.4m12.8 12.8-2.4-2.4M28.6 14.4l-2.4 2.4M13.4 29.6l2.4-2.4" fill="none" stroke="#a97438" strokeWidth=".9" />
      <g className="journey-compass-needle">
        <path d="m27 15-3.2 9.8L21 22l-2.8-2.8Z" fill="#bc3515" />
        <path d="m15 29 3.2-9.8L21 22l2.8 2.8Z" fill="#391912" />
      </g>
      <circle cx="21" cy="22" r="1.8" fill="#edc880" stroke="#895523" strokeWidth=".7" />
    </svg>
  );
}

function RouteTrail({ vertical = false }) {
  const segments = vertical ? [
    "M20 125C2 196 38 306 20 375",
    "M20 375C2 446 38 556 20 625",
    "M20 625C2 696 38 806 20 875",
  ] : [
    "M125 34C200 8 300 8 375 34",
    "M375 34C450 60 550 60 625 34",
    "M625 34C700 8 800 8 875 34",
  ];
  const points = [125, 375, 625, 875];
  return (
    <div className={`journey-trail ${vertical ? "journey-trail-vertical" : "journey-trail-horizontal"}`} aria-hidden="true">
      <svg viewBox={vertical ? "0 0 40 1000" : "0 0 1000 68"} preserveAspectRatio="none">
        {segments.map(path => (
          <g key={path}>
            <path className="journey-trail-dotted" d={path} vectorEffect="non-scaling-stroke" />
            <path className="journey-trail-progress" d={path} pathLength="1" />
          </g>
        ))}
      </svg>
      {points.map(point => <i key={point} className="journey-trail-stop" style={vertical ? { top: `${point / 10}%`, left: "50%" } : { left: `${point / 10}%`, top: "50%" }} />)}
      <span className="journey-trail-marker" style={vertical ? { left: "50%", top: "12.5%" } : { left: "12.5%", top: "50%" }} />
    </div>
  );
}

function JourneyRoute() {
  return (
    <div className="journey-fold" id="home-journey-route">
      <div className="journey-hinge">
        <div className="journey-paper journey-route-paper">
          <div className="eyebrow"><i aria-hidden="true" />Across four countries</div>
          <h3>From Rajasthan <em>to the world.</em></h3>
          <div className="journey-route-map">
            <RouteTrail />
            <RouteTrail vertical />
            <ol className="journey-destinations">
              {destinations.map(({ name, art, alt, event }, index) => (
                <li className="journey-destination" key={art}>
                  <button type="button" data-country={name} data-event={event} aria-label={name} aria-pressed={index === 0} aria-controls="journey-destination-detail" aria-describedby={`home-journey-${art}-event`}>
                    <span className="journey-landmark"><img src={`assets/art/journey/${art}.webp`} alt={alt} loading="lazy" decoding="async" /></span>
                    <span className="journey-stop-copy"><strong>{name}</strong><span id={`home-journey-${art}-event`}>{event}</span></span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <p className="journey-destination-detail" id="journey-destination-detail" aria-live="polite" aria-atomic="true">
            <strong>India</strong><span>Bijainagar, Rajasthan</span>
          </p>
          <button className="journey-replay" type="button">Replay journey</button>
        </div>
      </div>
    </div>
  );
}

export function JourneyStory({ showHighlights = true }) {
  const Heading = showHighlights ? "h3" : "h2";
  return (
    <div className="journey-fold" id="home-journey-story">
      <div className="journey-hinge">
        <div className="journey-paper journey-story-paper">
          <div className="journey-floral-frame" aria-hidden="true"><i /><i /><i /><i /></div>
          <div className="journey-wrap journey-editorial">
            <div className="journey-story-photos">
              <div className="journey-photo-mount">
                <a className="journey-editorial-photo" href="assets/images/hero-wedding.webp" data-gallery="cuisine" data-position="4" aria-label="View wedding table settings">
                  <img src="assets/images/hero-wedding.webp" alt="A wedding table set with flowers and candlelight" width="1881" height="836" loading="lazy" />
                </a>
                <YearSeal idPrefix="journey-badge" className="year-seal journey-story-seal" />
              </div>
              {showHighlights && <a className="journey-archive-link" href="#gallery" data-gallery="events">
                <img src="assets/images/mauritius.webp" alt="Mukesh Khanna with guests at a wedding in Mauritius" width="1440" height="810" loading="lazy" />
                <span>Wedding in Mauritius</span><svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg>
              </a>}
            </div>
            <div className="journey-editorial-copy">
              <div className="eyebrow"><i aria-hidden="true" />Service · Care · Tradition</div>
              <Heading id="rooted-in-rajasthan" tabIndex={-1}>Rooted in<br /><em>Rajasthan.</em></Heading>
              <p>We started in Bijainagar in 1999. Over the years, we’ve cooked for school festivals in Gotan, family weddings in Jaipur and corporate gatherings across Rajasthan.</p>
              <p>When the celebrations took us overseas, our kitchen travelled too. A taste of home now reaches tables from Kathmandu to Mauritius.</p>
              {showHighlights && <dl className="facts journey-facts">
                <div><dt>Years of service</dt><dd>27+</dd></div>
                <div><dt>Catering partners</dt><dd>20+</dd></div>
                <div><dt>Countries</dt><dd>4</dd></div>
              </dl>}
            </div>
          </div>
          <JourneyRoute />
        </div>
      </div>
    </div>
  );
}

export default function HomeJourney() {
  return (
    <section className="royal-journey" aria-labelledby="story-heading">
      <div className="journey-banner">
        <img className="journey-palace" src="assets/art/journey/sandstone-palace-extended.webp" alt="Hand-printed Rajasthani palace with carved balconies and domed pavilions" width="1774" height="887" loading="lazy" decoding="async" />
        <div className="journey-wrap journey-banner-copy">
          <div className="eyebrow"><i aria-hidden="true" />Our Journey</div>
          <h2 id="story-heading">From Bijainagar<br />to <em>Beyond.</em></h2>
          <p>Since 1999, we’ve brought the flavours of Rajasthan to celebrations across India, Nepal, Sri Lanka and Mauritius.</p>
          <a className="button journey-control journey-watch" href="#rooted-in-rajasthan">
            <Compass /><span className="journey-control-label">Watch Our Journey</span><i className="journey-chevron" aria-hidden="true" />
          </a>
        </div>
      </div>
      <JourneyStory />
    </section>
  );
}
