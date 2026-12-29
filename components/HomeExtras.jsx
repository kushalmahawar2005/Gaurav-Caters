import { InvitationEnvelope } from "./HospitalityArt";

const menu = [
  {
    name: "Rajasthani Classics", detail: "Dal, baati and thick Moti Roti from Bijainagar Dhaba.", href: "services.html#dhaba",
    art: "rajasthani-thali", photo: "food", position: 0, alt: "Rajasthani thali with bowls of dal and vegetables, baati, rice and flatbread",
  },
  {
    name: "South Indian Counters", detail: "Crisp dosas prepared on the griddle during your event.", href: "services.html#counters",
    art: "south-indian-dosa", photo: "counters", position: 2, alt: "A chef lifts a crisp rolled dosa on a live griddle beside three chutneys",
  },
  {
    name: "Fruit & Mocktails", detail: "Fresh fruit displays and chilled drinks for your guests.", href: "services.html#counters",
    art: "fruit-mocktails", photo: "service", position: 1, alt: "A server carries saffron and pomegranate mocktails on a brass tray",
  },
];

function CulinaryDirection() {
  return (
    <svg className="culinary-direction" width="38" height="18" viewBox="0 0 38 18" aria-hidden="true" fill="none">
      <path d="m2 9 3-3 3 3-3 3Z" fill="var(--culinary-gold)" />
      <path className="culinary-direction-stem" d="M9 9h23" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
      <path d="m27 4 5 5-5 5" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HomeMenu() {
  return (
    <section className="home-menu" aria-labelledby="home-menu-title">
      <div className="wrap home-menu-grid">
        <div className="culinary-heading">
          <div className="eyebrow"><i aria-hidden="true"></i>Pure vegetarian</div>
          <h2 id="home-menu-title">What’s on <em>the menu</em></h2>
        </div>
        <a className="culinary-gallery" href="assets/images/food.webp" data-gallery="cuisine" data-position="0" aria-haspopup="dialog" aria-label="Open food gallery: Rajasthani Classics">
          <span className="culinary-plate">
            {menu.map(({ photo, position, alt }, index) => (
              <img key={photo} className={index === 0 ? "culinary-photo is-shown" : "culinary-photo"} src={`assets/images/${photo}.webp`}
                alt={alt} data-position={position} aria-hidden={index !== 0} loading="lazy" decoding="async" />
            ))}
          </span>
        </a>
        <ul className="culinary-categories" aria-label="Culinary categories">
          {menu.map(({ name, detail, href, art }, index) => (
            <li className="culinary-category" key={name} data-featured={index === 0 ? "" : undefined}>
              <img className="culinary-illustration" src={`assets/art/culinary/${art}.webp`} alt="" loading="lazy" decoding="async" />
              <div className="culinary-category-copy">
                <h3>{name}</h3>
                <p id={`culinary-detail-${art}`}>{detail}</p>
                <button type="button" disabled aria-label={name} aria-pressed={index === 0} aria-describedby={`culinary-detail-${art}`} />
              </div>
              <a className="culinary-category-link" href={href} aria-label={`Explore ${name}`}><CulinaryDirection /></a>
            </li>
          ))}
        </ul>
        <a className="culinary-plan" data-plan="Food catering" href="mailto:Caters.Gaurav@gmail.com" aria-haspopup="dialog">
          <span className="culinary-cloche" aria-hidden="true">
            <img className="culinary-serving-plate" src="assets/art/culinary/brass-serving-plate.webp" alt="" width="192" height="80" loading="lazy" />
            <img className="culinary-cloche-lid" src="assets/art/culinary/brass-cloche-lid.webp" alt="" width="192" height="143" loading="lazy" />
          </span>
          <span className="culinary-plan-label">Plan your menu</span>
          <CulinaryDirection />
        </a>
      </div>
    </section>
  );
}

export function HomePlanning() {
  return (
    <section className="wrap home-planning" aria-labelledby="home-planning-title">
      <div className="reveal">
        <div className="eyebrow"><i aria-hidden="true"></i>Before you book</div>
        <h2 id="home-planning-title">Catering <em>questions</em></h2>
        <p>Share the occasion, city and approximate guest count. Choose the services you need and send an enquiry to discuss the menu and availability.</p>
        <a className="button primary enquiry-action" data-plan="" href="mailto:Caters.Gaurav@gmail.com" aria-haspopup="dialog">
          <InvitationEnvelope /><span>Start an enquiry</span><svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg>
        </a>
      </div>
      <div className="folds reveal">
        <details>
          <summary>Is the menu fully vegetarian?</summary>
          <p>Yes. We serve pure vegetarian food and customise the menu around your guests and the occasion.</p>
        </details>
        <details>
          <summary>Can I book just the service team?</summary>
          <p>Yes. You can enquire about food catering, service staff or individual live counters. We can also work with your existing caterer.</p>
        </details>
        <details>
          <summary>Can I choose the live counters?</summary>
          <p>Yes. Choose from Rajasthani cooking, South Indian stations, fresh fruit and a mocktail bar. <a href="services.html#counters">Explore live counters.</a></p>
        </details>
        <details>
          <summary>Do you cater outside Bijainagar?</summary>
          <p>We’ve catered across Rajasthan and beyond. Include your venue or event city when you enquire so we can discuss availability.</p>
        </details>
      </div>
    </section>
  );
}
