const services = [
  {
    id: "food",
    title: "Food Catering",
    description: "Vegetarian menus made for your guests.",
    width: 1280,
    height: 1024,
    alt: "A vegetarian thali with dal, baati and vegetables",
  },
  {
    id: "service",
    title: "Service Catering",
    description: "From the welcome tray to the last course.",
    width: 1254,
    height: 1254,
    alt: "A server carrying saffron and pomegranate mocktails",
  },
  {
    id: "counters",
    title: "Live Counters",
    description: "Dosas, mocktails and regional favourites.",
    width: 1280,
    height: 1024,
    alt: "A dosa being prepared on a hot griddle",
  },
];

function RoyalGateway() {
  return (
    <svg className="service-gateway" viewBox="0 0 48 48" aria-hidden="true" fill="none" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <path className="service-gateway-outline" d="M5 42h34M8 41V22c0-5 3-8 6-10 3-2 5-4 8-7 3 3 5 5 8 7 3 2 6 5 6 10v19M12 41V23c0-3 2-6 5-8l5-4 5 4c3 2 5 5 5 8v18" />
      <g className="service-gateway-door service-gateway-door-left">
        <path d="M13 40V23q2-4 8-6v23zM15 26v10h4V25z" />
      </g>
      <g className="service-gateway-door service-gateway-door-right">
        <path d="M31 40V23q-2-4-8-6v23zM29 26v10h-4V25z" />
      </g>
      <path className="service-gateway-arrow" d="m10 28 2.5-2.5L15 28l-2.5 2.5L10 28Zm5 0h25m-5-5 5 5-5 5" />
    </svg>
  );
}

export default function HomeServices() {
  return (
    <section className="offerings framed" id="services" aria-labelledby="services-heading">
      <div className="service-heritage-frame" aria-hidden="true">
        <span className="service-frame-strip service-frame-top" />
        <span className="service-frame-strip service-frame-right" />
        <span className="service-frame-strip service-frame-bottom" />
        <span className="service-frame-strip service-frame-left" />
        <span className="service-frame-inner" />
        <i /><i /><i /><i />
      </div>
      <div className="service-layout">
        <div className="service-heading">
          <div className="service-kicker"><i aria-hidden="true" />What we offer<i aria-hidden="true" /></div>
          <h2 id="services-heading">Our <em>Services</em></h2>
        </div>
        <div className="service-cards" id="home-service-cards">
          {services.map(({ id, title, description, width, height, alt }) => (
            <a
              className="service-card"
              href={`services.html#${id}`}
              key={id}
              aria-labelledby={`home-service-${id}`}
              aria-describedby={`home-service-description-${id}`}
            >
              <div className="service-picture">
                <img src={`assets/images/${id}.webp`} width={width} height={height} alt={alt} loading="lazy" decoding="async" />
              </div>
              <div className="service-caption">
                <div>
                  <h3 id={`home-service-${id}`}>{title}</h3>
                  <p id={`home-service-description-${id}`}>{description}</p>
                </div>
                <RoyalGateway />
              </div>
            </a>
          ))}
        </div>
        <div className="service-carousel-controls" hidden>
          <button type="button" aria-label="Previous service" aria-controls="home-service-cards" data-service-scroll="-1">
            <svg className="icon left" aria-hidden="true"><use href="#arrow" /></svg>
          </button>
          <button type="button" aria-label="Next service" aria-controls="home-service-cards" data-service-scroll="1">
            <svg className="icon" aria-hidden="true"><use href="#arrow" /></svg>
          </button>
        </div>
        <p className="service-swipe-hint">Swipe to see more services</p>
      </div>
    </section>
  );
}
