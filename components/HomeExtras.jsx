const menu = [
  { name: "Rajasthani classics", detail: "Dal, baati and thick Moti Roti from Bijainagar Dhaba.", href: "services.html#dhaba" },
  { name: "South Indian counters", detail: "Crisp dosas prepared on the griddle during your event.", href: "services.html#counters" },
  { name: "Fruit and mocktails", detail: "Fresh fruit displays and chilled drinks for your guests.", href: "services.html#counters" },
];

const eventPhotos = [
  { file: "mauritius", title: "Donear Group wedding", location: "Mauritius", alt: "Mukesh Khanna seated with wedding guests", width: 1440, height: 810 },
  { file: "ahmedabad", title: "Red Earth Garden", location: "Ahmedabad", alt: "Chef Ajay Chopra with a member of the catering team", width: 768, height: 1280 },
  { file: "jaipur", title: "Shri Jagmahal Resort", location: "Jaipur", alt: "Harji Lal Atal with a guest at a family wedding", width: 900, height: 1600 },
];

export function HomeMenu() {
  return (
    <section className="home-menu" aria-labelledby="home-menu-title">
      <div className="wrap home-menu-grid">
        <div className="home-menu-copy reveal">
          <div className="eyebrow"><i aria-hidden="true"></i>Pure vegetarian</div>
          <h2 id="home-menu-title">What’s on <em>the menu</em></h2>
          <ul>
            {menu.map(({ name, detail, href }) => (
              <li key={name}>
                <a href={href}>
                  <div><h3>{name}</h3><p>{detail}</p></div>
                  <svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg>
                </a>
              </li>
            ))}
          </ul>
          <a className="text-link" data-plan="Food catering" href="mailto:Caters.Gaurav@gmail.com">
            Plan your menu <svg className="icon" aria-hidden="true"><use href="#arrow" /></svg>
          </a>
        </div>
        <a className="home-menu-image reveal" href="assets/images/hero-live.webp" data-gallery="cuisine" data-position="5">
          <img src="assets/images/hero-live.webp" width="1881" height="836" loading="lazy" alt="A chef lifts a freshly made jalebi from a live cooking station" />
          <span>Jalebis at a live counter <svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg></span>
        </a>
      </div>
    </section>
  );
}

export function HomeEvents() {
  return (
    <section className="home-events" aria-labelledby="home-events-title">
      <div className="wrap">
        <div className="section-heading home-events-heading reveal">
          <div>
            <div className="eyebrow"><i aria-hidden="true"></i>Event archive</div>
            <h2 id="home-events-title">From the <em>guest table</em></h2>
          </div>
          <a className="text-link" href="journey.html#gallery" data-gallery="events">
            Browse the archive <svg className="icon" aria-hidden="true"><use href="#grid" /></svg>
          </a>
        </div>
        <div className="home-event-grid">
          {eventPhotos.map(({ file, title, location, alt, width, height }, index) => (
            <a className="home-event reveal" key={file} href={`assets/images/${file}.webp`} data-gallery="events" data-position={index}>
              <img src={`assets/images/${file}.webp`} alt={alt} width={width} height={height} loading="lazy" />
              <div className="home-event-copy">
                <div><p>{location}</p><h3>{title}</h3></div>
                <span className="circle"><svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg></span>
              </div>
            </a>
          ))}
        </div>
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
        <a className="button primary" data-plan="" href="mailto:Caters.Gaurav@gmail.com">
          Start an enquiry <svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg>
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
