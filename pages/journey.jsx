import SiteLayout from "../components/SiteLayout";

export default function JourneyPage() {
  return (
    <SiteLayout
      page="journey"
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
        <section className="wrap chapter" aria-labelledby="chapter-title">
          <div>
            <div className="eyebrow"><i aria-hidden="true"></i>Service · Care · Tradition</div>
            <h2 id="chapter-title">Rooted in<br /> <em>Rajasthan.</em></h2>
          </div>
          <div className="prose">
            <p>We started in Bijainagar in 1999. Over the years, we’ve cooked for school festivals in Gotan, family weddings in Jaipur and corporate gatherings across Rajasthan.</p>
            <p>When the celebrations took us overseas, our kitchen travelled too. A taste of home now reaches tables from Kathmandu to Mauritius.</p>
          </div>
        </section>

        <div className="route wrap reveal">
          <svg className="route-path" viewBox="0 0 900 70" aria-hidden="true" preserveAspectRatio="none">
            <path d="M0 40C65 70 152 -12 220 25S363 61 422 27S576 7 642 39S788 8 900 42" stroke="currentColor" fill="none" strokeWidth="1.5" strokeDasharray="3 6" strokeLinecap="round" />
          </svg>
          <ul aria-label="Places we’ve served">
            <li><img src="assets/art/india.svg" width="160" height="98" alt="" /><h3>India</h3><p>Bijainagar, Rajasthan</p></li>
            <li><img src="assets/art/nepal.svg" width="160" height="98" alt="" /><h3>Nepal</h3><p>Hyatt Regency, Kathmandu</p></li>
            <li><img src="assets/art/lanka.svg" width="160" height="98" alt="" /><h3>Sri Lanka</h3><p>Colombo wedding</p></li>
            <li><img src="assets/art/mauritius.svg" width="160" height="98" alt="" /><h3>Mauritius</h3><p>Donear Group wedding</p></li>
          </ul>
        </div>

        <section className="event-archive" id="gallery" aria-labelledby="archive-title">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <div className="eyebrow"><i aria-hidden="true"></i>Event archive</div>
                <h2 id="archive-title">Guests at <em>our table</em></h2>
              </div>
              <a className="text-link" data-gallery="events" href="assets/images/mauritius.webp">View all 8 photos <svg className="icon" aria-hidden="true"><use href="#grid" /></svg></a>
            </div>
            <div className="event-grid" tabIndex="0" role="region" aria-label="Event photographs">
              <a href="assets/images/mauritius.webp" data-gallery="events" data-position="0">
                <figure><div><img src="assets/images/mauritius.webp" alt="Mukesh Khanna seated with guests" width="1440" height="810" loading="lazy" /></div>
                  <figcaption>Mukesh Khanna <span>Donear Group wedding · Mauritius</span></figcaption>
                </figure>
              </a>
              <a href="assets/images/ahmedabad.webp" data-gallery="events" data-position="1">
                <figure><div><img src="assets/images/ahmedabad.webp" alt="Chef Ajay Chopra with a member of the team" width="768" height="1280" loading="lazy" /></div>
                  <figcaption>Chef Ajay Chopra <span>Red Earth Garden · Ahmedabad</span></figcaption>
                </figure>
              </a>
              <a href="assets/images/jaipur.webp" data-gallery="events" data-position="2">
                <figure><div><img src="assets/images/jaipur.webp" alt="Harji Lal Atal with a guest at a family wedding" width="900" height="1600" loading="lazy" /></div>
                  <figcaption>Harji Lal Atal <span>Shri Jagmahal Resort · Jaipur</span></figcaption>
                </figure>
              </a>
              <a href="assets/images/ceremony.webp" data-gallery="events" data-position="3">
                <figure><div><img src="assets/images/ceremony.webp" alt="Diya Kumari attending a wedding ceremony" width="709" height="1599" loading="lazy" /></div>
                  <figcaption>Diya Kumari <span>Wedding ceremony</span></figcaption>
                </figure>
              </a>
              <a href="assets/images/reception.webp" data-gallery="events" data-position="4">
                <figure><div><img src="assets/images/reception.webp" alt="Madan Dilawar with guests at a celebration" width="644" height="1440" loading="lazy" /></div>
                  <figcaption>Madan Dilawar <span>Event archive</span></figcaption>
                </figure>
              </a>
              <a href="assets/images/guests.webp" data-gallery="events" data-position="5">
                <figure><div><img src="assets/images/guests.webp" alt="Acharya Manish Ji with guests" width="1440" height="644" loading="lazy" /></div>
                  <figcaption>Acharya Manish Ji <span>Event archive</span></figcaption>
                </figure>
              </a>
              <a href="assets/images/meet.webp" data-gallery="events" data-position="6">
                <figure><div><img src="assets/images/meet.webp" alt="Anita Bhadel speaking with guests" width="478" height="850" loading="lazy" /></div>
                  <figcaption>Anita Bhadel <span>Event archive</span></figcaption>
                </figure>
              </a>
              <a href="assets/images/gathering.webp" data-gallery="events" data-position="7">
                <figure><div><img src="assets/images/gathering.webp" alt="Balmukund Acharya at a gathering" width="358" height="800" loading="lazy" /></div>
                  <figcaption>Balmukund Acharya <span>Event archive</span></figcaption>
                </figure>
              </a>
            </div>
            <div className="album-controls">
              <div className="album-position" aria-hidden="true"></div>
              <button type="button" className="circle" aria-label="Show earlier guests" disabled><svg className="icon left" aria-hidden="true"><use href="#arrow" /></svg></button>
              <button type="button" className="circle" aria-label="Show more guests"><svg className="icon" aria-hidden="true"><use href="#arrow" /></svg></button>
            </div>
          </div>
        </section>

        <section className="split-list places wrap" aria-labelledby="places-title">
          <div>
            <div className="eyebrow"><i aria-hidden="true"></i>Selected events</div>
            <h2 id="places-title">Where we’ve <em>served</em></h2>
            <dl className="facts">
              <div><dt>Years of service</dt><dd><span data-count="">27</span>+</dd></div>
              <div><dt>Catering partners</dt><dd><span data-count="">20</span>+</dd></div>
              <div><dt>Countries</dt><dd><span data-count="">4</span></dd></div>
            </dl>
          </div>
          <div className="folds">
            <details>
              <summary>Weddings across India</summary>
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
              <summary>International celebrations</summary>
              <ul>
                <li>Hyatt Regency, Kathmandu, Nepal</li>
                <li>Wedding celebrations in Colombo, Sri Lanka</li>
                <li>Donear Group wedding in Mauritius</li>
              </ul>
            </details>
            <details>
              <summary>Corporate &amp; community events</summary>
              <ul>
                <li>Anand Rathi corporate event, Jaipur</li>
                <li>L K Singhania Education Centre school fest, Gotan</li>
                <li>LIC and municipal events, Bijainagar</li>
                <li>RSWM corporate events</li>
              </ul>
            </details>
            <details>
              <summary>Catering partners</summary>
              <p>We provide complete catering and individual services to catering houses across India.</p>
              <dl>
                <dt>Mumbai</dt><dd>Popular Caters, Sumitra Caters and Foodlink Caters</dd>
                <dt>Ahmedabad</dt><dd>Flavour Caters and Purohit Caters</dd>
                <dt>Indore</dt><dd>Riddhi Siddhi Caters and Aayojan Caters</dd>
                <dt>Jaipur</dt><dd>Gyan Ji Sweets &amp; Caters, J. Oberoi Caters, Salsa Caters, Maharaja Caters and Agrawal Caters</dd>
                <dt>Bikaner</dt><dd>Jain Caters</dd>
                <dt>Jodhpur</dt><dd>Amar Caters, Ganpati Caters and Shubham Caters</dd>
                <dt>Pali</dt><dd>Ashok Ji Bhandari Catering and Sandeep Ji Surana Catering</dd>
                <dt>Udaipur</dt><dd>Yes Caters, Dhanraj Caters and Zeal Caters</dd>
              </dl>
            </details>
          </div>
        </section>

        <section className="press wrap" aria-labelledby="press-title">
          <div className="section-heading centered">
            <div className="eyebrow"><i aria-hidden="true"></i>From the archive</div>
            <h2 id="press-title">Press <em>clippings</em></h2>
          </div>
          <div className="press-links">
            <a href="assets/images/news-mauritius.webp" data-gallery="press" data-position="0">
              <img src="assets/images/news-mauritius.webp" width="780" height="1040" alt="" loading="lazy" />
              <div><span>Mauritius · 2015</span><h3>Bijainagar Gulabpura News</h3></div><svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg>
            </a>
            <a href="assets/images/news-sri-lanka.webp" data-gallery="press" data-position="1">
              <img src="assets/images/news-sri-lanka.webp" width="1280" height="622" alt="" loading="lazy" />
              <div><span>Sri Lanka · 2017</span><h3>Kharitat Sandesh</h3></div><svg className="icon up-right" aria-hidden="true"><use href="#arrow" /></svg>
            </a>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
