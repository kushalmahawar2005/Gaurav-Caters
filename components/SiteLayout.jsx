import Head from "next/head";
import Script from "next/script";

export default function SiteLayout({ page, title, description, children }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Head>
      <a className="skip-link" href="#main">Skip to content</a>
      <svg className="symbols" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <symbol id="arrow" viewBox="0 0 24 24"><path d="M3 12H21M14 5L21 12L14 19" /></symbol>
        <symbol id="grid" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.4" /><rect x="14" y="3" width="7" height="7" rx="1.4" /><rect x="3" y="14" width="7" height="7" rx="1.4" /><rect x="14" y="14" width="7" height="7" rx="1.4" /></symbol>
        <symbol id="close" viewBox="0 0 24 24"><path d="M5 5L19 19M19 5L5 19" /></symbol>
      </svg>
      <header className="masthead">
        <div className="wrap masthead-inner">
          <a className="brand" href="index.html" aria-label="Gaurav Caters home"><img src="assets/gaurav-caters.svg" width="148" height="63" alt="Gaurav Caters" /></a>
          <nav className="navigation" id="navigation" aria-label="Main">
            <a href="index.html" aria-current={page === "home" ? "page" : undefined}>Home</a>
            <a href="services.html" aria-current={page === "services" ? "page" : undefined}>Services</a>
            <a href="journey.html" aria-current={page === "journey" ? "page" : undefined}>Our Journey</a>
            <a href="journey.html#gallery" data-gallery="cuisine">Gallery</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="button primary" data-plan="" href="mailto:Caters.Gaurav@gmail.com">Plan an Event <svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg></a>
          <button className="menu-trigger" type="button" aria-label="Open menu" aria-controls="navigation" aria-expanded="false"><span></span><span></span></button>
        </div>
      </header>
      {children}
      <footer id="contact" className="footer" aria-label="Contact Gaurav Caters">
        <div className="contact-intro">
          <div className="centered wrap">
            <div className="eyebrow"><i aria-hidden="true"></i>Get in touch</div>
            <h2>Let’s plan <em>your event.</em></h2>
            <a className="button primary" data-plan="" href="mailto:Caters.Gaurav@gmail.com">Plan an Event <svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg></a>
          </div>
        </div>
        <div className="wrap">
          <div className="contact-details">
            <div className="footer-brand">
              <a className="brand" href="index.html" aria-label="Gaurav Caters home"><img loading="lazy" src="assets/gaurav-caters.svg" alt="Gaurav Caters" width="148" height="63" /></a>
              <p>Service · Care · Tradition</p>
            </div>
            <div>
              <h3>Our home</h3>
              <address>Bijainagar, District Beawar<br />Rajasthan 305624, India</address>
            </div>
            <div>
              <h3>Call us</h3>
              <div className="numbers">
                <a href="tel:+919413135491">+91 94131 35491</a>
                <a href="tel:+919251321696">+91 92513 21696</a>
                <a href="tel:+918952833313">+91 89528 33313</a>
                <a href="tel:+918104448081">+91 81044 48081</a>
              </div>
            </div>
            <div>
              <h3>Email us</h3>
              <a href="mailto:Caters.Gaurav@gmail.com">Caters.Gaurav@gmail.com</a>
              <a href="mailto:Bjnr.Dhaba@gmail.com">Bjnr.Dhaba@gmail.com</a>
            </div>
          </div>
          <div className="footer-end">
            <p>© Gaurav Caters</p>
            <a href="#top">Back to top <svg className="icon up" aria-hidden="true"><use href="#arrow" /></svg></a>
          </div>
        </div>
      </footer>

      <dialog className="planner" aria-labelledby="plan-title">
        <div className="planner-inner">
          <button className="close" type="button" aria-label="Close enquiry" data-close=""><svg className="icon" aria-hidden="true"><use href="#close" /></svg></button>
          <div className="eyebrow"><i aria-hidden="true"></i>Gaurav Caters</div>
          <h2 id="plan-title">Plan an <em>event.</em></h2>
          <p>Prepare an enquiry in your email app.</p>
          <form id="enquiry">
            <label>Occasion
              <select name="occasion" required>
                <option value="">Select an occasion</option>
                <option>Wedding</option>
                <option>Corporate event</option>
                <option>Birthday</option>
                <option>Anniversary</option>
                <option>Kitty party</option>
                <option>Religious programme</option>
                <option>Get-together</option>
                <option>Other event</option>
              </select>
            </label>
            <label>Event city<input name="city" autoComplete="address-level2" placeholder="City or town" maxLength="70" required pattern={".*\\S.*"} /></label>
            <label>Event date <small>(optional)</small><input type="date" name="date" /></label>
            <label>Guest count <small>(optional)</small><input name="guests" type="number" inputMode="numeric" min="1" placeholder="e.g. 150" /></label>
            <label className="full">Service
              <select name="service">
                <option>Full catering</option>
                <option>Food catering</option>
                <option>Service catering</option>
                <option>Live counters</option>
                <option>Bijainagar Dhaba</option>
                <option>Help me choose</option>
              </select>
            </label>
            <fieldset className="counter-choices full" hidden>
              <legend>Live counters <small>(optional)</small></legend>
              <label><input type="checkbox" name="counters" value="Rajasthani" />Rajasthani</label>
              <label><input type="checkbox" name="counters" value="South Indian" />South Indian</label>
              <label><input type="checkbox" name="counters" value="Fresh fruit" />Fresh fruit</label>
              <label><input type="checkbox" name="counters" value="Mocktail bar" />Mocktail bar</label>
            </fieldset>
            <button type="submit" className="button primary full">Open email draft <svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg></button>
          </form>
          <p className="enquiry-note">Prefer to call? <a href="tel:+919413135491">+91 94131 35491</a></p>
        </div>
      </dialog>

      <dialog className="viewer" aria-labelledby="viewer-title">
        <div className="viewer-inner">
          <div className="viewer-bar">
            <h2 id="viewer-title">Gallery</h2>
            <div className="viewer-sets" role="group" aria-label="Photo collection">
              <button data-set="cuisine" type="button">Food &amp; service</button>
              <button data-set="events" type="button">Event archive</button>
              <button data-set="press" type="button">Press</button>
            </div>
            <button className="close" type="button" aria-label="Close gallery" data-close=""><svg className="icon" aria-hidden="true"><use href="#close" /></svg></button>
          </div>
          <div className="viewer-stage">
            <button className="circle" type="button" aria-label="Previous photo" data-shift="-1"><svg className="icon left" aria-hidden="true"><use href="#arrow" /></svg></button>
            <img src="assets/images/food.webp" alt="Rajasthani thali" loading="lazy" />
            <button className="circle" type="button" aria-label="Next photo" data-shift="1"><svg className="icon" aria-hidden="true"><use href="#arrow" /></svg></button>
          </div>
          <div className="viewer-caption" aria-live="polite" aria-atomic="true">
            <div><h2>Rajasthani thali</h2><p>Food &amp; service</p></div>
            <span className="viewer-number"></span>
            <a href="assets/images/food.webp" target="_blank" rel="noopener" aria-label="Open full-size image in a new tab"><span>Full size</span><svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg></a>
          </div>
          <div className="filmstrip" role="group" aria-label="Select a photo"></div>
        </div>
      </dialog>
      <Script src="/site.js" strategy="afterInteractive" />
    </>
  );
}
