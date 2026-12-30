import SiteLayout from "../components/SiteLayout";
import EventsWeCater from "../components/EventsWeCater";
import FoodCateringBanner from "../components/FoodCateringBanner";
import CateringBanner from "../components/CateringBanner";
import LiveCounterSelection from "../components/LiveCounterSelection";
import ServiceNavigationArt from "../components/ServiceNavigationArt";

export default function ServicesPage() {
  return (
    <SiteLayout
      page="services"
      showContactIntro={false}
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
              <a href="#food"><ServiceNavigationArt service="food" /><span>Food Catering</span></a>
              <a href="#service"><ServiceNavigationArt service="service" /><span>Service Catering</span></a>
              <a href="#counters"><ServiceNavigationArt service="counters" /><span>Live Counters</span></a>
              <a href="#dhaba"><ServiceNavigationArt service="dhaba" /><span>Bijainagar Dhaba</span></a>
              <span className="navigation-current-thread" aria-hidden="true" hidden />
            </nav>
          </div>
          <FoodCateringBanner />
          <CateringBanner
            id="service"
            className="service-catering-banner"
            media={<img src="/assets/images/service.webp" width="1254" height="1254" alt="Welcome drinks served on a brass tray" decoding="async" loading="lazy" />}
            eyebrow="The team"
            heading="Service"
            description="From the first welcome drink to the last course, our team looks after your guests. We can also work alongside your own caterer."
            features={["Dining and buffet setup", "Trained service staff", "Coordination with your kitchen team"]}
            enquiry={{ label: "Enquire about staff", href: "mailto:Caters.Gaurav@gmail.com", "data-plan": "Service catering" }}
            gallery={{ href: "/assets/images/service.webp", position: 1 }}
          />
          <CateringBanner
            id="counters"
            className="service-catering-banner live-counters-banner"
            media={<img src="/assets/images/counters.webp" width="1280" height="1024" alt="A chef preparing dosa on a griddle beside copper serving bowls" decoding="async" loading="lazy" />}
            eyebrow="Made to order"
            heading="Live"
            accent="Counters"
            description="Guests can watch a dosa turn crisp on the griddle or choose a fresh mocktail. We plan each counter around your venue and menu."
            features={["Rajasthani and South Indian cooking", "Fresh fruit displays and mocktail bars", "Individual stalls or a full selection"]}
            enquiry={{ label: "Enquire about counters", href: "mailto:Caters.Gaurav@gmail.com", "data-plan": "Live counters" }}
            gallery={{ href: "/assets/images/counters.webp", position: 2 }}
          />
          <LiveCounterSelection />
          <CateringBanner
            id="dhaba"
            className="service-catering-banner services-dhaba-banner"
            media={
              <div className="services-dhaba-scene">
                <div className="services-dhaba-photo">
                  <img src="/assets/images/moti-roti.webp" width="1280" height="1024" alt="A thick Moti Roti on a hot iron tawa" decoding="async" loading="lazy" />
                  <span className="services-dhaba-steam" aria-hidden="true" />
                  <span className="services-dhaba-glow" aria-hidden="true" />
                </div>
              </div>
            }
            eyebrow="A Rajasthani tradition"
            heading="Bijainagar"
            accent="Dhaba"
            headingSuffix={<sup>&reg;</sup>}
            description="Bring a Rajasthani dhaba to your celebration. The centrepiece is Moti Roti, a thick, hand-shaped flatbread, cooked using the traditional keldi method."
            supportingContent={
              <div className="services-dhaba-brand">
                <img src="/assets/images/bijainagar.webp" width="303" height="115" alt="Bijainagar Dhaba" decoding="async" loading="lazy" />
              </div>
            }
            enquiry={{ label: "Enquire about the dhaba", href: "mailto:Bjnr.Dhaba@gmail.com", "data-plan": "Bijainagar Dhaba" }}
            gallery={{ href: "/assets/images/moti-roti.webp", position: 6 }}
          />
        </div>

        <EventsWeCater />
      </main>
    </SiteLayout>
  );
}
