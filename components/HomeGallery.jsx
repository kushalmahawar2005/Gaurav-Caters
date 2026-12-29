const guests = [
  ["mauritius", "Mukesh Khanna", "Donear Group wedding · Mauritius", 1440, 810, "50% 47%"],
  ["ahmedabad", "Chef Ajay Chopra", "Red Earth Garden · Ahmedabad", 768, 1280, "50% 16%"],
  ["jaipur", "Harji Lal Atal", "Shri Jagmahal Resort · Jaipur", 900, 1600, "50% 22%"],
  ["ceremony", "Diya Kumari", "Wedding ceremony", 709, 1599, "50% 47%"],
  ["reception", "Madan Dilawar", "Event archive", 644, 1440, "50% 28%"],
  ["guests", "Acharya Manish Ji", "Event archive", 1440, 644, "50% 50%"],
  ["meet", "Anita Bhadel", "Event archive", 478, 850, "50% 41%"],
  ["gathering", "Balmukund Acharya", "Event archive", 358, 800, "50% 31%"],
];

const cuttings = [
  ["news-mauritius", "Bijainagar Gulabpura News", "Mauritius · 24 March 2015", 780, 1040],
  ["news-sri-lanka", "Kharitat Sandesh", "Sri Lanka · 2017", 1280, 622],
];

const headingPhotos = [
  ["hero-wedding", "hero-cuisine", "food"],
  ["hero-live", "service", "counters"],
];

function asset(file) {
  return `assets/images/${file}.webp`;
}

function Arrow({ direction = "" }) {
  return <svg className={`icon ${direction}`} aria-hidden="true"><use href="#arrow" /></svg>;
}

function FloralRule({ className = "" }) {
  return (
    <div className={`gallery-floral-rule ${className}`} aria-hidden="true">
      <svg viewBox="0 0 56 34" width="42" height="26" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
        <path d="M28 27C18 20 21 10 28 3c7 7 10 17 0 24Z" fill="#eed1a1" />
        <path d="M28 27C16 26 9 18 9 9c9 2 15 7 19 18Zm0 0c12-1 19-9 19-18-9 2-15 7-19 18Z" />
        <path d="M28 27C17 32 7 27 3 19c8-1 14 0 19 5m6 3c11 5 21 0 25-8-8-1-14 0-19 5M21 32h14" />
      </svg>
    </div>
  );
}

function PressIllustration({ stack = false }) {
  return (
    <svg className="gallery-press-illustration" viewBox="0 0 76 60" width="76" height="60" aria-hidden="true" focusable="false">
      {stack ? (
        <g stroke="#9b6238" strokeLinejoin="round">
          <path d="m8 41 44-12 17 8v12L25 57 8 50Z" fill="#c58e53" />
          <path d="m8 41 43-11 18 7-44 12Z" fill="#fff2d3" />
          <path d="M25 49v8m3-5 36-9M11 46l11 5" fill="none" />
          <path d="m12 30 41-9 15 5v10L23 46l-11-7Z" fill="#bc5a3b" />
          <path d="m12 30 41-9 15 5-45 12Z" fill="#f6ddad" />
          <path d="m27 40 37-9" stroke="#fff2d3" />
        </g>
      ) : (
        <g stroke="#9b6238" strokeLinejoin="round">
          <path d="m12 25 17-8 26 10 11 15-31 14L12 43Z" fill="#c98e55" />
          <path d="m12 34 24 15 27-12v6L35 56 12 43Z" fill="#f4d5a0" />
          <path d="m14 40 21 12 27-12" fill="none" />
        </g>
      )}
      <g className="gallery-paper-fold" stroke="#9b6238" strokeLinejoin="round">
        <path d={stack ? "M17 16 54 7l11 12-42 13Z" : "m12 25 8-17 34 7 12 27-30 11Z"} fill="#fff2d3" />
        <path d={stack ? "m23 20 29-8 4 3-29 8Z" : "m22 13 29 6 3 5-34-7Z"} fill="#bc5a3b" stroke="none" />
        <path d={stack ? "m29 25 26-8m-23 11 26-8" : "m18 23 15 5m-17-1 16 6m-17-2 16 6m9 1 16 7m-15-3 10 4"} fill="none" />
        {!stack && <path d="m38 25 15 4 5 11-17-6Z" fill="#d3a45c" />}
      </g>
    </svg>
  );
}

function GuestPhoto({ position }) {
  const [file, name, detail, width, height, focal] = guests[position];
  return (
    <a className="gallery-guest" href={asset(file)} data-gallery="events" data-position={position} aria-haspopup="dialog">
      <span className={width > height ? "gallery-photo-mat landscape" : "gallery-photo-mat"}>
        <img src={asset(file)} alt="" width={width} height={height} style={{ "--guest-focal": focal }} loading="lazy" decoding="async" />
      </span>
      <span className="gallery-guest-caption">
        <span><strong>{name}</strong><small>{detail}</small></span>
        <span className="gallery-photo-arrow" aria-hidden="true"><Arrow direction="up-right" /></span>
      </span>
    </a>
  );
}

export default function HomeGallery() {
  return (
    <section className="home-events heritage-gallery" id="gallery" aria-labelledby="home-events-title">
      <div className="gallery-frame">
        <div className="gallery-botanicals" aria-hidden="true"><i /><i /><i /><i /></div>
        <header className="gallery-heading">
          {headingPhotos.map((files, side) => (
            <div className="gallery-memory" key={files[0]} aria-hidden="true">
              {files.map((file, index) => (
                <img src={asset(file)} alt="" key={file}
                  style={{ "--memory-angle": `${[-4, 3, -2, 4][index + side]}deg`, "--gallery-delay": `${70 * index}ms` }}
                  loading="lazy" decoding="async" />
              ))}
            </div>
          ))}
          <div className="gallery-title">
            <FloralRule />
            <h2 id="home-events-title">Gallery</h2>
          </div>
        </header>
        <div className="gallery-content">
          <section className="gallery-guests" aria-labelledby="gallery-guests-title">
            <h3 id="gallery-guests-title">Guests at Our Table</h3>
            <div className="gallery-editorial" id="gallery-editorial">
              {guests.map(([file], position) => <GuestPhoto key={file} position={position} />)}
            </div>
            <div className="gallery-complete">
              <a href="#gallery-editorial" className="gallery-show-all" aria-haspopup="dialog">
                View all 8 photos <svg className="icon" aria-hidden="true"><use href="#grid" /></svg>
              </a>
            </div>
            <dialog className="gallery-collection" aria-labelledby="gallery-collection-title">
              <div className="gallery-collection-bar">
                <h3 id="gallery-collection-title">Guests at Our Table</h3>
                <form method="dialog">
                  <button type="submit" className="close" aria-label="Close full collection" autoFocus><svg className="icon" aria-hidden="true"><use href="#close" /></svg></button>
                </form>
              </div>
              <div className="gallery-all-grid">
                {guests.map(([file], position) => <GuestPhoto key={file} position={position} />)}
              </div>
            </dialog>
          </section>
          <section className="gallery-press" aria-labelledby="gallery-press-title">
            <FloralRule className="gallery-separator" />
            <div className="gallery-press-heading">
              <PressIllustration />
              <h3 id="gallery-press-title">Newspaper Cuttings</h3>
              <PressIllustration stack />
            </div>
            <div className="gallery-press-grid">
              {cuttings.map(([file, name, detail, width, height], index) => (
                <a className="gallery-clipping" key={file} href={asset(file)} data-gallery="press" data-position={index}
                  aria-haspopup="dialog" aria-label={`Read clipping from ${name}, ${detail}`}>
                  <span className="gallery-paper-mat">
                    <img src={asset(file)} alt={`Original Hindi newspaper cutting from ${name}`} width={width} height={height} loading="lazy" decoding="async" />
                  </span>
                  <span className="gallery-paper-caption">
                    <strong>{name}</strong><small>{detail}</small>
                    <span className="gallery-read-clipping">Read clipping <Arrow direction="up-right" /></span>
                  </span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
