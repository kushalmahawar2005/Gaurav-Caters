import Head from "next/head";
import Script from "next/script";
import FloatingWhatsApp from "./FloatingWhatsApp";
import { HospitalityCloche, HospitalityDecoration } from "./HospitalityArt";
import OccasionPicker from "./OccasionPicker";
import OccasionPlanners, { OccasionPlannerLink } from "./OccasionPlanners";

export default function SiteLayout({ page, title, description, children, showContactIntro = true }) {
  const origin = process.env.NEXT_PUBLIC_SITE_URL;
  const pagePath = page === "home" ? "/" : `/${page}.html`;
  const imagePath = "/assets/images/social-preview.jpg";
  const shareImage = origin ? new URL(imagePath, origin).href : imagePath;
  const shareTitle = page === "home" ? "Gaurav Caters | Every Occasion, Beautifully Served" : title;
  const shareDescription = page === "home"
    ? "Premium vegetarian catering, professional service and live food counters for weddings, corporate events and celebrations."
    : description;
  const imageAlt = "A traditional vegetarian thali from Gaurav Caters";
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Gaurav Caters" />
        <meta property="og:title" content={shareTitle} />
        <meta property="og:description" content={shareDescription} />
        {origin && <meta property="og:url" content={new URL(pagePath, origin).href} />}
        <meta property="og:image" content={shareImage} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={imageAlt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={shareTitle} />
        <meta name="twitter:description" content={shareDescription} />
        <meta name="twitter:image" content={shareImage} />
        <meta name="twitter:image:alt" content={imageAlt} />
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
          <div className="mobile-navigation" id="mobile-navigation">
            <button className="mobile-navigation-close" type="button" aria-label="Close menu">
              <svg className="icon" aria-hidden="true"><use href="#close" /></svg>
            </button>
            <nav className="navigation" data-page={page} aria-label="Main">
              <a href="index.html" data-nav-section="home" aria-current={page === "home" ? "page" : undefined}><span>Home</span></a>
              <a href="services.html" data-nav-section="services" aria-current={page === "services" ? "page" : undefined}><span>Services</span></a>
              <a href="journey.html" data-nav-section="journey" aria-current={page === "journey" ? "page" : undefined}><span>Our Journey</span></a>
              <a href={page === "home" ? "#gallery" : "index.html#gallery"} data-nav-section="gallery"><span>Gallery</span></a>
              <a href="#contact" data-nav-section="contact"><span>Contact</span></a>
              <span className="navigation-current-thread" aria-hidden="true" hidden />
            </nav>
          </div>
          <a className="button" data-plan="" href="mailto:Caters.Gaurav@gmail.com" aria-haspopup="dialog">
            <svg className="cloche" viewBox="0 0 40 32" aria-hidden="true">
              <g className="cloche-cover">
                <circle cx="20" cy="4" r="1.8" />
                <path d="M20 6v1M4 23a16 16 0 0 1 32 0H4Zm5-4q2-6 8-8" />
              </g>
              <path d="M1 26h38l-4 4H5Z" />
            </svg>
            Plan an Event
            <svg className="chevron" viewBox="0 0 16 10" aria-hidden="true"><path d="m1 1 7 7 7-7" /></svg>
          </a>
          <button className="menu-trigger" type="button" aria-label="Open menu" aria-controls="mobile-navigation" aria-haspopup="dialog" aria-expanded="false"><span></span><span></span></button>
        </div>
      </header>
      {children}
      <footer id="contact" className="footer" aria-label="Contact Gaurav Caters">
        {showContactIntro && <div className={page === "home" ? "contact-intro hospitality-cta" : "contact-intro"}>
          {page === "home" && <HospitalityDecoration />}
          <div className="centered wrap">
            <div className="eyebrow"><i aria-hidden="true"></i>Get in touch</div>
            <h2>Let’s plan <em>your event.</em></h2>
            <a className={page === "home" ? "button primary enquiry-action" : "button primary"} data-plan="" href="mailto:Caters.Gaurav@gmail.com" aria-haspopup={page === "home" ? "dialog" : undefined}>
              {page === "home" ? <><HospitalityCloche /><span>Plan an Event</span></> : "Plan an Event"} <svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg>
            </a>
          </div>
        </div>}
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
              <OccasionPlannerLink planner="catering-partnership" footer>Catering partnership</OccasionPlannerLink>
            </div>
          </div>
          <div className="footer-end">
            <p>© Gaurav Caters</p>
            <a href="#top">Back to top <svg className="icon up" aria-hidden="true"><use href="#arrow" /></svg></a>
          </div>
        </div>
      </footer>
      <OccasionPlanners page={page} />

      <dialog className="planner royal-planner" aria-labelledby="occasion-picker-title">
        <button className="close occasion-dismiss" type="button" aria-label="Close occasion selection" data-close="" autoFocus><svg className="icon" aria-hidden="true"><use href="#close" /></svg></button>
        <div className="occasion-scroll">
        <OccasionPicker />
        <div className="planner-inner" id="planner-details" hidden>
          <div className="eyebrow"><i aria-hidden="true"></i>Gaurav Caters</div>
          <h2 id="plan-title" tabIndex={-1}>Plan an <em>event.</em></h2>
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
        </div>
      </dialog>

      <dialog className="viewer" aria-labelledby="viewer-title">
        <div className="viewer-inner">
          <div className="viewer-bar">
            <h2 id="viewer-title">Gallery</h2>
            <div className="viewer-sets" role="group" aria-label="Photo collection" hidden>
              <button data-set="cuisine" type="button">Food &amp; service</button>
              <button data-set="events" type="button">Event archive</button>
              <button data-set="press" type="button">Press</button>
            </div>
            <button className="close" type="button" aria-label="Close gallery" data-close=""><svg className="icon" aria-hidden="true"><use href="#close" /></svg></button>
          </div>
          <div className="viewer-stage">
            <button className="circle" type="button" aria-label="Previous photo" data-shift="-1"><svg className="icon left" aria-hidden="true"><use href="#arrow" /></svg></button>
            <div className="viewer-photo-area">
              <img src="assets/images/food.webp" alt="Rajasthani thali" loading="lazy" />
            </div>
            <button className="circle" type="button" aria-label="Next photo" data-shift="1"><svg className="icon" aria-hidden="true"><use href="#arrow" /></svg></button>
            <div className="viewer-zoom" role="group" aria-label="Clipping magnification" hidden>
              <button type="button" data-zoom="-1" aria-label="Zoom out">−</button>
              <output aria-label="Clipping zoom">100%</output>
              <button type="button" data-zoom="1" aria-label="Zoom in">+</button>
            </div>
          </div>
          <div className="viewer-caption" aria-live="polite" aria-atomic="true">
            <div><h2>Rajasthani thali</h2><p>Food &amp; service</p></div>
            <button type="button" className="viewer-all" hidden>All photos</button>
            <span className="viewer-number"></span>
            <a href="assets/images/food.webp" target="_blank" rel="noopener" aria-label="Open full-size image in a new tab"><span>Full size</span><svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg></a>
          </div>
          <div className="filmstrip" role="group" aria-label="Select a photo"></div>
        </div>
      </dialog>
      <FloatingWhatsApp />
      <Script src={process.env.NEXT_PUBLIC_SITE_SCRIPT || "/site.js"} strategy="afterInteractive" />
    </>
  );
}
