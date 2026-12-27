import { HomeEvents, HomeMenu, HomePlanning } from "../components/HomeExtras";
import SiteLayout from "../components/SiteLayout";

export default function HomePage() {
  return (
    <SiteLayout
      page="home"
      title="Gaurav Caters | Vegetarian Catering in Rajasthan Since 1999"
      description="Vegetarian catering, professional event service and live food counters for weddings and celebrations. Based in Bijainagar, Rajasthan."
    >
      <main id="main">
        <section className="hero" aria-label="Catering highlights" aria-roledescription="carousel">
          <div className="hero-images" aria-hidden="true">
            <img className="selected" src="assets/images/hero-cuisine.webp" alt="" width="1881" height="836" fetchPriority="high" />
            <img src="assets/images/hero-wedding.webp" alt="" width="1881" height="836" fetchPriority="low" />
            <img src="assets/images/hero-live.webp" alt="" width="1881" height="836" fetchPriority="low" />
          </div>
          <div className="wrap hero-inner">
            <div className="hero-content">
              <div className="eyebrow"><i aria-hidden="true"></i>Bijainagar, Rajasthan <span className="dot"></span> Since 1999</div>
              <div className="hero-copy" aria-live="polite" aria-atomic="true">
                <h1>A Taste of<br /><em>Tradition.</em></h1>
                <p>Pure vegetarian catering for grand weddings, corporate events and intimate celebrations.</p>
              </div>
              <div className="hero-actions">
                <a className="button primary" href="#services"><span>Explore Services</span> <svg className="icon" aria-hidden="true"><use href="#arrow" /></svg></a>
                <a className="button outline" href="journey.html#gallery" data-gallery="cuisine"><svg className="icon" aria-hidden="true"><use href="#grid" /></svg> View Gallery</a>
              </div>
            </div>
            <a className="year-seal" href="journey.html" aria-label="Discover our journey since 1999">
              <svg className="seal-ring" viewBox="0 0 150 150" aria-hidden="true">
                <defs>
                  <path id="badge-top" d="M22 75a53 53 0 1 1 106 0" />
                  <path id="badge-base" d="M15 75a60 60 0 0 0 120 0" />
                </defs>
                <circle cx="75" cy="75" r="69" stroke="#922409" fill="#ffedc6" strokeWidth="1.35" />
                <circle cx="75" cy="75" r="65.5" stroke="#ad4725" fill="none" strokeWidth=".9" strokeDasharray="1 2" />
                <circle cx="75" cy="75" r="47.8" stroke="#aa431e" fill="none" strokeWidth=".75" />
                <text><textPath href="#badge-top" startOffset="50%">GAURAV CATERS</textPath></text>
                <text><textPath href="#badge-base" startOffset="50%">RAJASTHAN</textPath></text>
                <path fill="#ba3915" d="M18 69 Q19 75 24 76 Q19 77 18 83 Q17 77 12 76 Q17 75 18 69Z M132 69 Q133 75 138 76 Q133 77 132 83 Q131 77 126 76 Q131 75 132 69Z" />
              </svg>
              <span><em>Since</em><strong>1999</strong></span>
            </a>
            <div className="hero-controls">
              <div className="count" aria-hidden="true"><span>01</span><i></i><span>03</span></div>
              <div className="arrow-pair">
                <button className="circle" type="button" aria-label="Previous slide" data-shift="-1"><svg className="icon left" aria-hidden="true"><use href="#arrow" /></svg></button>
                <button className="circle" type="button" aria-label="Next slide" data-shift="1"><svg className="icon" aria-hidden="true"><use href="#arrow" /></svg></button>
              </div>
            </div>
          </div>
        </section>
        <nav className="occasion-band" aria-label="Start planning by occasion">
          <div className="occasions">
            <a href="mailto:Caters.Gaurav@gmail.com" data-plan="" data-occasion="Wedding">
              <img src="assets/art/wedding.svg" width="88" height="82" alt="" />Weddings
            </a>
            <i aria-hidden="true"></i>
            <a href="mailto:Caters.Gaurav@gmail.com" data-plan="" data-occasion="Corporate event">
              <img src="assets/art/business.svg" width="88" height="82" alt="" />Corporate Events
            </a>
            <i aria-hidden="true"></i>
            <a href="mailto:Caters.Gaurav@gmail.com" data-plan="" data-occasion="Birthday">
              <img src="assets/art/birthday.svg" width="88" height="82" alt="" />Birthdays
            </a>
            <i aria-hidden="true"></i>
            <a href="mailto:Caters.Gaurav@gmail.com" data-plan="" data-occasion="Anniversary">
              <img src="assets/art/anniversary.svg" width="88" height="82" alt="" />Anniversaries
            </a>
            <i aria-hidden="true"></i>
            <a href="mailto:Caters.Gaurav@gmail.com" data-plan="" data-occasion="Get-together">
              <img src="assets/art/drinks.svg" width="88" height="82" alt="" />Private Parties
            </a>
            <i aria-hidden="true"></i>
            <a href="mailto:Caters.Gaurav@gmail.com" data-plan="" data-occasion="Religious programme">
              <img src="assets/art/devotion.svg" width="88" height="82" alt="" />Religious Events
            </a>
          </div>
        </nav>
        <section className="offerings framed" id="services" aria-labelledby="services-heading">
          <div className="wrap">
            <div className="section-heading centered reveal">
              <div className="eyebrow"><i aria-hidden="true"></i>What we offer</div>
              <h2 id="services-heading">Our <em>Services</em></h2>
            </div>
            <div className="service-cards">
              <a className="picture-link reveal" href="services.html#food">
                <div className="picture-frame"><img src="assets/images/food.webp" width="1280" height="1024" alt="A vegetarian thali with dal, baati and vegetables" /></div>
                <div className="picture-caption">
                  <div><h3>Food Catering</h3><p>Vegetarian menus made for your guests.</p></div>
                  <span className="circle"><svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg></span>
                </div>
              </a>
              <a className="picture-link reveal" href="services.html#service">
                <div className="picture-frame"><img src="assets/images/service.webp" width="1254" height="1254" alt="A server carrying saffron and pomegranate mocktails" /></div>
                <div className="picture-caption">
                  <div><h3>Service Catering</h3><p>From the welcome tray to the last course.</p></div>
                  <span className="circle"><svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg></span>
                </div>
              </a>
              <a className="picture-link reveal" href="services.html#counters">
                <div className="picture-frame"><img src="assets/images/counters.webp" width="1280" height="1024" alt="A dosa being prepared on a hot griddle" /></div>
                <div className="picture-caption">
                  <div><h3>Live Counters</h3><p>Dosas, mocktails and regional favourites.</p></div>
                  <span className="circle"><svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg></span>
                </div>
              </a>
            </div>
          </div>
        </section>

        <HomeMenu />

        <section className="signature" aria-labelledby="signature-heading">
          <div className="signature-photo">
            <img src="assets/images/moti-roti.webp" alt="A thick Moti Roti browning on a tawa" width="1280" height="1024" loading="lazy" />
          </div>
          <div className="wrap">
            <div className="signature-copy reveal">
              <div className="eyebrow"><i aria-hidden="true"></i>Our signature experience</div>
              <h2 id="signature-heading">Bijainagar<br /><em>Dhaba</em><sup>®</sup></h2>
              <p>Thick, golden Moti Roti and traditional keldi cooking bring the warmth of a Rajasthani dhaba to your celebration.</p>
              <a className="button outline" href="services.html#dhaba">Discover the Dhaba <svg className="icon" aria-hidden="true"><use href="#arrow" /></svg></a>
            </div>
          </div>
        </section>

        <section className="wrap home-story" aria-labelledby="story-heading">
          <div className="story-photos reveal">
            <a href="assets/images/hero-wedding.webp" data-gallery="cuisine" data-position="4" className="story-main" aria-label="View wedding table settings">
              <img src="assets/images/hero-wedding.webp" alt="A wedding table set with flowers and candlelight" width="1881" height="836" loading="lazy" />
            </a>
            <a href="journey.html#gallery" data-gallery="events" className="print">
              <img src="assets/images/mauritius.webp" alt="Mukesh Khanna with guests at a wedding in Mauritius" width="1440" height="810" loading="lazy" />
              <span>Wedding in Mauritius <svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg></span>
            </a>
          </div>
          <div className="home-story-copy reveal">
            <div className="eyebrow"><i aria-hidden="true"></i>Our journey</div>
            <h2 id="story-heading">From Bijainagar<br /><em>to the world.</em></h2>
            <p>Our story began in Rajasthan in 1999. Since then, we’ve served wedding guests from Jaipur to Kathmandu, Colombo and Mauritius.</p>
            <dl className="facts">
              <div><dt>Years of service</dt><dd><span data-count="">27</span>+</dd></div>
              <div><dt>Catering partners</dt><dd><span data-count="">20</span>+</dd></div>
              <div><dt>Countries</dt><dd><span data-count="">4</span></dd></div>
            </dl>
            <a className="text-link" href="journey.html">Read our story <svg className="icon" aria-hidden="true"><use href="#arrow" /></svg></a>
          </div>
        </section>
        <HomeEvents />
        <HomePlanning />
      </main>
    </SiteLayout>
  );
}
