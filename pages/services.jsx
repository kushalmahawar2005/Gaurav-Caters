import SiteLayout from "../components/SiteLayout";

export default function ServicesPage() {
  return (
    <SiteLayout
      page="services"
      title="Catering Services & Bijainagar Dhaba® | Gaurav Caters"
      description="Tailored vegetarian menus, professional service, live counters and traditional Rajasthani cooking for weddings, corporate events and private gatherings."
    >
      <main id="main">
        <section className="page-hero">
          <img src="assets/images/hero-wedding.webp" alt="" width="1881" height="836" fetchPriority="high" />
          <div className="wrap">
            <div className="eyebrow"><i aria-hidden="true"></i>Pure vegetarian <span className="dot"></span> Since 1999</div>
            <h1>Our <em>Services</em></h1>
            <p>Choose a full catering team or bring one of our specialities to your celebration.</p>
          </div>
        </section>
        <div className="service-book">
          <div className="browse">
            <nav className="section-links wrap" aria-label="Browse services">
              <a href="#food"><img src="assets/images/food.webp" width="62" height="62" alt="" />Food Catering</a>
              <a href="#service"><img src="assets/images/service.webp" width="62" height="62" alt="" />Service Catering</a>
              <a href="#counters"><img src="assets/images/counters.webp" width="62" height="62" alt="" />Live Counters</a>
              <a href="#dhaba"><img src="assets/images/moti-roti.webp" width="62" height="62" alt="" />Bijainagar Dhaba</a>
            </nav>
          </div>
          <div className="features wrap">
            <section className="feature" id="food" aria-labelledby="food-title">
              <a className="feature-image" href="assets/images/food.webp" data-gallery="cuisine" data-position="0">
                <img src="assets/images/food.webp" width="1280" height="1024" alt="Traditional vegetarian thali with dal and baati" />
                <span><svg className="icon" aria-hidden="true"><use href="#grid" /></svg> View gallery</span>
              </a>
              <div className="feature-copy">
                <div className="eyebrow"><i aria-hidden="true"></i>The menu</div>
                <h2 id="food-title">Food <em>Catering</em></h2>
                <p>Start with a family favourite. Pair a Rajasthani thali with hot dosas, seasonal fruit and a round of fresh mocktails.</p>
                <ul>
                  <li>Custom vegetarian menus</li>
                  <li>Regional and contemporary cooking</li>
                  <li>Courses timed to your celebration</li>
                </ul>
                <a className="button primary" data-plan="Food catering" href="mailto:Caters.Gaurav@gmail.com">Plan your menu <svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg></a>
              </div>
            </section>
            <section className="feature" id="service" aria-labelledby="service-title">
              <a className="feature-image" href="assets/images/service.webp" data-gallery="cuisine" data-position="1">
                <img src="assets/images/service.webp" width="1254" height="1254" alt="Welcome drinks served on a brass tray" loading="lazy" />
                <span><svg className="icon" aria-hidden="true"><use href="#grid" /></svg> View gallery</span>
              </a>
              <div className="feature-copy">
                <div className="eyebrow"><i aria-hidden="true"></i>The team</div>
                <h2 id="service-title">Service <em>Catering</em></h2>
                <p>From the first welcome drink to the last course, our team looks after your guests. We can also work alongside your own caterer.</p>
                <ul>
                  <li>Dining and buffet setup</li>
                  <li>Trained service staff</li>
                  <li>Coordination with your kitchen team</li>
                </ul>
                <a className="button primary" data-plan="Service catering" href="mailto:Caters.Gaurav@gmail.com">Enquire about staff <svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg></a>
              </div>
            </section>
            <section className="feature" id="counters" aria-labelledby="counters-title">
              <a className="feature-image" href="assets/images/counters.webp" data-gallery="cuisine" data-position="2">
                <img src="assets/images/counters.webp" width="1280" height="1024" alt="A freshly rolled dosa at a live food station" loading="lazy" />
                <span><svg className="icon" aria-hidden="true"><use href="#grid" /></svg> View gallery</span>
              </a>
              <div className="feature-copy">
                <div className="eyebrow"><i aria-hidden="true"></i>Made to order</div>
                <h2 id="counters-title">Live <em>Counters</em></h2>
                <p>Guests can watch a dosa turn crisp on the griddle or choose a fresh mocktail. We plan each counter around your venue and menu.</p>
                <ul>
                  <li>Rajasthani and South Indian cooking</li>
                  <li>Fresh fruit displays and mocktail bars</li>
                  <li>Individual stalls or a full selection</li>
                </ul>
                <a className="button primary" data-plan="Live counters" href="mailto:Caters.Gaurav@gmail.com">Enquire about counters <svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg></a>
              </div>
            </section>
            <section className="feature" id="dhaba" aria-labelledby="dhaba-title">
              <a className="feature-image" href="assets/images/moti-roti.webp" data-gallery="cuisine" data-position="6">
                <img src="assets/images/moti-roti.webp" width="1280" height="1024" alt="A thick Moti Roti on a hot iron tawa" loading="lazy" />
                <span><svg className="icon" aria-hidden="true"><use href="#grid" /></svg> View gallery</span>
              </a>
              <div className="feature-copy">
                <div className="eyebrow"><i aria-hidden="true"></i>A Rajasthani tradition</div>
                <h2 id="dhaba-title">Bijainagar <em>Dhaba</em><sup>®</sup></h2>
                <p>Bring a Rajasthani dhaba to your celebration. The centrepiece is Moti Roti, a thick, hand-shaped flatbread, cooked using the traditional keldi method.</p>
                <img className="dhaba-mark" src="assets/images/bijainagar.webp" width="303" height="115" loading="lazy" alt="Bijainagar Dhaba" />
                <a className="button primary" data-plan="Bijainagar Dhaba" href="mailto:Bjnr.Dhaba@gmail.com">Enquire about the dhaba <svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg></a>
              </div>
            </section>
          </div>
        </div>

        <section className="counter-menu signature" id="selection" aria-labelledby="counter-heading">
          <div className="signature-photo"><img src="assets/images/hero-live.webp" width="1881" height="836" loading="lazy" alt="Jalebis being made fresh at a live counter" /></div>
          <div className="wrap">
            <div className="signature-copy reveal">
              <div className="eyebrow"><i aria-hidden="true"></i>Made in front of you</div>
              <h2 id="counter-heading">Choose your<br /> <em>live counters.</em></h2>
              <p>Pick the stations you’d like at your event. We’ll include your selection in the enquiry.</p>
              <fieldset className="counter-choices" aria-label="Live counters">
                <label><input type="checkbox" value="Rajasthani" />Rajasthani</label>
                <label><input type="checkbox" value="South Indian" />South Indian</label>
                <label><input type="checkbox" value="Fresh fruit" />Fresh fruit</label>
                <label><input type="checkbox" value="Mocktail bar" />Mocktail bar</label>
              </fieldset>
              <a className="button outline" data-plan="Live counters" href="mailto:Caters.Gaurav@gmail.com">Plan my counters <span className="picked" aria-live="polite"></span><svg className="icon" aria-hidden="true"><use href="#arrow" /></svg></a>
            </div>
          </div>
        </section>
        <section className="split-list occasions-list wrap" aria-labelledby="occasions-title">
          <div>
            <div className="eyebrow"><i aria-hidden="true"></i>Occasions</div>
            <h2 id="occasions-title">Events we <em>cater</em></h2>
          </div>
          <div className="folds">
            <details>
              <summary><img src="assets/art/wedding.svg" width="48" height="45" alt="" />Weddings &amp; anniversaries</summary>
              <p>Combine a custom vegetarian menu, staffed service and live counters for wedding functions, receptions and anniversary dinners.</p>
            </details>
            <details>
              <summary><img src="assets/art/business.svg" width="48" height="45" alt="" />Corporate events &amp; meets</summary>
              <p>Plan a meal around your programme, from a team get-together to a company event with a full buffet and service staff.</p>
            </details>
            <details>
              <summary><img src="assets/art/birthday.svg" width="48" height="45" alt="" />Birthdays &amp; private gatherings</summary>
              <p>Choose a menu for a birthday, kitty party or family get-together. A fruit counter or mocktail bar can also be arranged on its own.</p>
            </details>
            <details>
              <summary><img src="assets/art/devotion.svg" width="48" height="45" alt="" />Religious programmes</summary>
              <p>From a small gathering to a community meal, we’ll discuss the occasion’s food requirements with you and plan a strictly vegetarian menu.</p>
            </details>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
