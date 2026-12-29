import SiteLayout from "../components/SiteLayout";
import { JourneyStory } from "../components/HomeJourney";
import { ServedBoundary, ServedIllustration } from "../components/JourneyIllustrations";

export default function JourneyPage() {
  return (
    <SiteLayout
      page="journey"
      showContactIntro={false}
      title="Our Journey | Gaurav Caters"
      description="Since 1999, Gaurav Caters has brought Rajasthani hospitality from Bijainagar to events across India, Nepal, Sri Lanka and Mauritius."
    >
      <main id="main">
        <section className="page-hero journey-hero">
          <img src="assets/images/buffet.webp" alt="" width="1600" height="1067" fetchPriority="high" />
          <div className="wrap">
            <div className="eyebrow"><i aria-hidden="true"></i>Bijainagar, Rajasthan <span className="dot"></span> Est. 1999</div>
            <h1>Our <em>Journey</em></h1>
            <p>From our first table in Bijainagar to wedding feasts across four countries.</p>
          </div>
        </section>
        <section className="royal-journey" aria-labelledby="rooted-in-rajasthan">
          <JourneyStory showHighlights={false} />
        </section>

        <section className="journey-served wrap" data-journey-served aria-labelledby="places-title">
          <ServedBoundary />
          <div className="journey-served-intro">
            <div className="eyebrow"><i aria-hidden="true"></i>Selected events</div>
            <h2 id="places-title">Where we’ve <em>served</em></h2>
            <dl className="journey-served-facts">
              <div><dt>Years of service</dt><dd><ServedIllustration kind="calendar" /><span><span data-count="800">27</span>+</span></dd></div>
              <div><dt>Catering partners</dt><dd><ServedIllustration kind="thali" /><span><span data-count="800">20</span>+</span></dd></div>
              <div><dt>Countries</dt><dd><ServedIllustration kind="globe" /><span data-count="800">4</span></dd></div>
            </dl>
          </div>
          <div className="journey-served-folds">
            <details>
              <summary><ServedIllustration kind="wedding" /><span>Weddings across India</span></summary>
              <ul>
                <li>Devigarh Palace, Nathwara</li>
                <li>R K Community Hall, Kishangarh</li>
                <li>J P Palace, Agra</li>
                <li>Shiv Vilas Resort, Kukas, Jaipur</li>
                <li>Radisson Blu, Mahabalipuram</li>
                <li>Anand Ornaments family events, Bhilwara</li>
              </ul>
            </details>
            <details>
              <summary><ServedIllustration kind="flight" /><span>International celebrations</span></summary>
              <ul>
                <li>Hyatt Regency, Kathmandu, Nepal</li>
                <li>Wedding celebrations in Colombo, Sri Lanka</li>
                <li>Donear Group wedding in Mauritius</li>
              </ul>
            </details>
            <details>
              <summary><ServedIllustration kind="banquet" /><span>Corporate &amp; community events</span></summary>
              <ul>
                <li>Anand Rathi corporate event, Jaipur</li>
                <li>L K Singhania Education Centre school fest, Gotan</li>
                <li>LIC and municipal events, Bijainagar</li>
                <li>RSWM corporate events</li>
              </ul>
            </details>
            <details>
              <summary><ServedIllustration kind="chefs" /><span>Catering partners</span></summary>
              <p>We provide complete catering and individual services to catering houses across India.</p>
              <ul>
                <li><strong>Mumbai</strong> <span>Popular Caters, Sumitra Caters and Foodlink Caters</span></li>
                <li><strong>Ahmedabad</strong> <span>Flavour Caters and Purohit Caters</span></li>
                <li><strong>Indore</strong> <span>Riddhi Siddhi Caters and Aayojan Caters</span></li>
                <li><strong>Jaipur</strong> <span>Gyan Ji Sweets &amp; Caters, J. Oberoi Caters, Salsa Caters, Maharaja Caters and Agrawal Caters</span></li>
                <li><strong>Bikaner</strong> <span>Jain Caters</span></li>
                <li><strong>Jodhpur</strong> <span>Amar Caters, Ganpati Caters and Shubham Caters</span></li>
                <li><strong>Pali</strong> <span>Ashok Ji Bhandari Catering and Sandeep Ji Surana Catering</span></li>
                <li><strong>Udaipur</strong> <span>Yes Caters, Dhanraj Caters and Zeal Caters</span></li>
              </ul>
            </details>
          </div>
        </section>

      </main>
    </SiteLayout>
  );
}
