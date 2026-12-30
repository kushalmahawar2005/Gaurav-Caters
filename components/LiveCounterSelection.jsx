import { InvitationCorners, InvitationOrnament } from "./RoyalInvitation";
import { artSource } from "./WeddingPlanner";

const options = [
  { name: "Rajasthani", art: "rajasthani" },
  { name: "South Indian", art: "dosa" },
  { name: "Fresh fruit", art: "fresh-fruit" },
  { name: "Mocktail bar", art: "mocktail" },
];

export default function LiveCounterSelection() {
  return (
    <section className="live-counter-selection" id="selection" aria-labelledby="counter-heading" hidden>
      <div className="live-counter-florals" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="wrap">
        <header className="live-counter-heading">
          <InvitationOrnament />
          <div className="live-counter-eyebrow"><i aria-hidden="true" />Made in front of you<i aria-hidden="true" /></div>
          <h2 id="counter-heading">Choose your <em>live counters.</em></h2>
          <p>Pick the stations you’d like at your event. We’ll include your selection in the enquiry.</p>
        </header>
        <fieldset className="live-counter-grid" aria-label="Live counters">
          {options.map(({ name, art }) => (
            <label className="live-counter-card" data-counter-art={art} key={name}>
              <input type="checkbox" name="counters" value={name} />
              <InvitationCorners />
              <img src={artSource(art)} alt="" loading="lazy" decoding="async" />
              <span>{name}</span>
              <svg className="live-counter-star" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                <path d="M10 1c1.55 5.84 3.16 7.45 9 9-5.84 1.55-7.45 3.16-9 9-1.55-5.84-3.16-7.45-9-9 5.84-1.55 7.45-3.16 9-9Z" fill="currentColor" />
              </svg>
            </label>
          ))}
        </fieldset>
        <div className="live-counter-actions">
          <a className="button primary" data-plan="Live counters" href="mailto:Caters.Gaurav@gmail.com" aria-haspopup="dialog">
            <span>Plan my counters<span className="live-counter-button-count" /></span>
            <svg className="icon" aria-hidden="true"><use href="#arrow" /></svg>
          </a>
          <p className="live-counter-status" role="status" aria-live="polite" aria-atomic="true">0 counters selected</p>
        </div>
      </div>
    </section>
  );
}
