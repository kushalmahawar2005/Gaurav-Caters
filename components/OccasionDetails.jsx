import { occasions } from "./RoyalInvitation";

// Descriptions follow the existing Events we cater entries on the Services page.
export const occasionDetails = {
  wedding: {
    target: "cater-weddings",
    media: { src: "assets/images/occasion-weddings.webp", width: 611, height: 407, focus: "25%", alt: "Wedding guests being served at a vegetarian buffet beneath a floral canopy" },
    description: "Combine a custom vegetarian menu, staffed service and live counters for your wedding function or reception.",
    points: ["Wedding functions and receptions", "Custom vegetarian menus", "Staffed service and live counters"],
  },
  business: {
    target: "cater-corporate-events",
    media: { src: "assets/images/occasion-corporate-events.webp", width: 610, height: 407, focus: "22%", alt: "Guests at a corporate event beside a buffet with vegetarian snacks and drinks" },
    description: "Plan a meal around your programme, from a team get-together to a company event with a full buffet and service staff.",
    points: ["Team get-togethers and company events", "Full buffet and service staff"],
  },
  birthday: {
    target: "cater-birthdays",
    media: { src: "assets/images/occasion-birthdays.webp", width: 611, height: 394, focus: "8%", alt: "A family gathered around a birthday cake and a table of refreshments" },
    description: "Choose a menu for a birthday celebration. A fruit counter or mocktail bar can also be arranged on its own.",
    points: ["Birthday menus", "Fruit counter or mocktail bar"],
  },
  anniversary: {
    target: "cater-anniversaries",
    media: { src: "assets/images/occasion-anniversaries.webp", width: 610, height: 394, focus: "20%", alt: "A couple at an anniversary dinner with flowers and a candlelit vegetarian meal" },
    description: "Combine a custom vegetarian menu, staffed service and live counters for your anniversary dinner.",
    points: ["Anniversary dinners", "Custom vegetarian menus", "Staffed service and live counters"],
  },
  drinks: {
    target: "cater-private-parties",
    media: { src: "assets/images/occasion-private-parties.webp", width: 611, height: 412, focus: "10%", alt: "Friends sharing drinks and vegetarian snacks at a garden gathering" },
    description: "Choose a menu for a kitty party or family get-together. A fruit counter or mocktail bar can also be arranged on its own.",
    points: ["Kitty parties and family get-togethers", "Fruit counter or mocktail bar"],
  },
  devotion: {
    target: "cater-religious-events",
    media: { src: "assets/images/occasion-religious-events.webp", width: 610, height: 412, focus: "17%", alt: "A family gathered in prayer beside a lamp and a vegetarian meal" },
    description: "From a small gathering to a community meal, we’ll discuss the occasion’s food requirements with you and plan a strictly vegetarian menu.",
    points: ["Small gatherings and community meals", "Strictly vegetarian menus"],
  },
};

function OccasionMedia({ media }) {
  return (
    <figure className="occasion-detail-media" style={{ "--occasion-media-ratio": `${media.width} / ${media.height * .73}`, "--occasion-media-focus": media.focus }}>
      {media.type === "video" ? (
        <video src={media.src} poster={media.poster} width={media.width} height={media.height} aria-label={media.alt} controls playsInline preload="none" />
      ) : (
        <img src={media.src} alt={media.alt} width={media.width} height={media.height} loading="lazy" decoding="async" />
      )}
    </figure>
  );
}

function MenuCloche() {
  return (
    <svg className="occasion-action-art" width="26" height="26" viewBox="0 0 28 28" aria-hidden="true" focusable="false">
      <path d="M2 21h24l-3 3H5Z" fill="#edc880" />
      <g className="occasion-action-lid">
        <path d="M12 10V8a2 2 0 0 1 4 0v2" fill="#edc880" />
        <path d="M3 21a11 11 0 0 1 22 0Z" fill="#fff0cf" />
        <path d="M7 18a8 8 0 0 1 7-5" fill="none" stroke="#b88a3f" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function MenuBook() {
  return (
    <svg className="occasion-action-art" width="26" height="26" viewBox="0 0 28 28" aria-hidden="true" focusable="false">
      <path d="m6 7 16-2v18L6 25a2 2 0 0 1-2-2V9Z" fill="#b88a3f" />
      <path d="m7 9 14-2v14L7 23q-1 0-1-1V10Z" fill="#fff0cf" />
      <path d="m9 16 9-1m-9 4 9-1" stroke="#b88a3f" />
      <g className="occasion-action-cover">
        <path d="m6 6 15-2v14L6 20q-2 0-2 2V8Z" fill="#b74329" />
        <path d="m9 10 9-1m-9 4 7-1" stroke="#edc880" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function OccasionActions({ target, label }) {
  const occasion = label.toLowerCase().replaceAll(" ", "-");
  const href = action => `services.html?${new URLSearchParams({ occasion, action, category: target })}#events-we-cater`;
  return (
    <div className="occasion-detail-actions">
      <a className="occasion-action occasion-action-primary" href={href("plan-menu")}>
        <MenuCloche /><span>Plan your menu</span><svg className="icon" aria-hidden="true"><use href="#arrow" /></svg>
      </a>
      <a className="occasion-action occasion-action-secondary" href={href("whats-on-the-menu")}>
        <MenuBook /><span>What’s on the menu?</span><svg className="icon" aria-hidden="true"><use href="#arrow" /></svg>
      </a>
    </div>
  );
}

export default function OccasionDetails() {
  return (
    <dialog className="occasion-detail" aria-labelledby="occasion-detail-wedding">
      <button type="button" className="close occasion-detail-close" aria-label="Close occasion details" data-close="" autoFocus>
        <svg className="icon" aria-hidden="true"><use href="#close" /></svg>
      </button>
      <div className="occasion-detail-scroll">
        {occasions.map(([label, occasion, art], index) => {
          const { media, description, points, target } = occasionDetails[art];
          return (
            <section data-occasion-panel={occasion} key={occasion} hidden={index !== 0}>
              <OccasionMedia media={media} />
              <div className="occasion-detail-copy">
                <div className="eyebrow"><i aria-hidden="true" />Occasions</div>
                <h2 id={`occasion-detail-${art}`} className="occasion-detail-title" tabIndex={0}><span>{label}</span></h2>
                <p>{description}</p>
                <ul>{points.map(point => <li key={point}>{point}</li>)}</ul>
                <OccasionActions target={target} label={label} />
              </div>
            </section>
          );
        })}
      </div>
    </dialog>
  );
}
