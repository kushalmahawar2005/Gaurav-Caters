import Head from "next/head";
import { HomeMenu, HomePlanning } from "../components/HomeExtras";
import HomeGallery from "../components/HomeGallery";
import HomeServices from "../components/HomeServices";
import HomeDhaba from "../components/HomeDhaba";
import HomeJourney from "../components/HomeJourney";
import YearSeal from "../components/YearSeal";
import SiteLayout from "../components/SiteLayout";
import RoyalInvitation from "../components/RoyalInvitation";
import OccasionDetails from "../components/OccasionDetails";

const royalArch = "M-.5 0V-.43Q-.52-.57-.41-.59Q-.46-.73-.30-.73Q-.32-.88-.17-.85Q-.14-.94-.07-.93Q-.03-.95 0-1Q.03-.95.07-.93Q.14-.94.17-.85Q.32-.88.30-.73Q.46-.73.41-.59Q.52-.57.5-.43V0Z";

const heroPhotos = [
  {
    name: "hero-cuisine",
    className: "hero-cuisine-photo",
  },
  {
    name: "hero-wedding",
    className: "hero-wedding-photo",
  },
  {
    name: "hero-live",
    className: "hero-live-photo",
    alt: "A chef lifts a fresh jalebi above a traditional kadai.",
  },
];

const heroPhoto = name => `assets/images/${name}.webp`;
const mobilePhoto = name => `assets/images/${name}-mobile.webp`;

export default function HomePage() {
  return (
    <SiteLayout
      page="home"
      title="Gaurav Caters | Vegetarian Catering in Rajasthan Since 1999"
      description="Vegetarian catering, professional event service and live food counters for weddings and celebrations. Based in Bijainagar, Rajasthan."
    >
      <Head>
        <link rel="preload" as="image" media="(max-width: 735px)" href={mobilePhoto(heroPhotos[0].name)} fetchPriority="high" />
        <link rel="preload" as="image" media="(width > 735px)" href={heroPhoto(heroPhotos[0].name)} fetchPriority="high" />
      </Head>
      <main id="main">
        <section className="hero" data-portrait-slide="" aria-label="Catering highlights" aria-roledescription="carousel">
          <div className="hero-images">
            {heroPhotos.map(({ name, className, alt = "" }, index) => (
              <picture key={name} className={`hero-media ${index === 0 ? "selected" : ""}`}>
                <source media="(max-width: 735px)" srcSet={index === 0 ? mobilePhoto(name) : undefined}
                  data-srcset={index === 0 ? undefined : mobilePhoto(name)} width="1024" height="1536" type="image/webp" />
                <img
                  className={className}
                  src={index === 0 ? heroPhoto(name) : undefined}
                  data-src={index === 0 ? undefined : heroPhoto(name)}
                  alt={alt}
                  width="1881"
                  height="836"
                  fetchPriority={index === 0 ? "high" : "low"}
                />
              </picture>
            ))}
            <svg className="royal-arch" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <clipPath id="royal-arch-clip" clipPathUnits="objectBoundingBox">
                  <path d={royalArch} />
                </clipPath>
              </defs>
              <path className="royal-arch-edge" d={royalArch} vectorEffect="non-scaling-stroke" />
            </svg>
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
                <a className="button outline" href="#gallery" data-gallery="cuisine"><svg className="icon" aria-hidden="true"><use href="#grid" /></svg> View Gallery</a>
              </div>
            </div>
            <YearSeal />
            <div className="hero-controls">
              <div className="count" aria-hidden="true"><span>01</span><i></i><span>03</span></div>
              <div className="arrow-pair">
                <button className="circle hero-playback" type="button" aria-label="Pause slideshow"><span aria-hidden="true">Ⅱ</span></button>
                <button className="circle" type="button" aria-label="Previous slide" data-shift="-1"><svg className="icon left" aria-hidden="true"><use href="#arrow" /></svg></button>
                <button className="circle" type="button" aria-label="Next slide" data-shift="1"><svg className="icon" aria-hidden="true"><use href="#arrow" /></svg></button>
              </div>
            </div>
          </div>
        </section>
        <RoyalInvitation />
        <OccasionDetails />
        <HomeServices />

        <HomeMenu />

        <HomeDhaba />

        <HomeJourney />
        <HomeGallery />
        <HomePlanning />
      </main>
    </SiteLayout>
  );
}
