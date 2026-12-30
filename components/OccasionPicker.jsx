import { occasionArt } from "./OccasionArt";
import { InvitationCorners, InvitationOrnament, occasions } from "./RoyalInvitation";

const plannerKeys = {
  wedding: "weddings",
  business: "corporate-events",
  birthday: "birthdays",
  anniversary: "anniversaries",
  drinks: "private-parties",
  devotion: "religious-events",
};

function SealedInvitation() {
  return (
    <svg className="occasion-envelope" viewBox="0 0 104 78" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="occasion-envelope-brass" x2="1" y2="1">
          <stop stopColor="#f8dda5" /><stop offset=".58" stopColor="#d8a052" /><stop offset="1" stopColor="#a85830" />
        </linearGradient>
      </defs>
      <path d="M7 28h90v42H7Z" fill="#8c432b" stroke="#71311c" strokeWidth="1.5" />
      <g className="occasion-envelope-flap">
        <path d="M7 28h90L54 57q-2 1.3-4 0Z" fill="url(#occasion-envelope-brass)" stroke="#8b5429" strokeWidth="1.5" />
        <path d="M13 31h78L52 55Z" fill="none" stroke="#ffe0a0" />
        <path d="M24 33q12 3 19 11m37-11q-12 3-19 11" fill="none" stroke="#ac672f" />
      </g>
      <g className="occasion-envelope-letter">
        <rect x="18" y="27" width="68" height="42" rx="1" fill="#fff3d8" stroke="#9e6935" />
        <rect x="22" y="31" width="60" height="34" fill="none" stroke="#b88a3f" />
        <path d="M29 36h10m26 0h10M31 49h42m-35 4h28" fill="none" stroke="#b88a3f" />
        <path d="M52 45c-6-1-10-5-9-10 5 1 8 4 9 7 1-3 4-6 9-7 1 5-3 9-9 10Zm0-3q-5-4 0-10 5 6 0 10Z" fill="#bc3515" stroke="#edc880" />
      </g>
      <path d="M7 29 52 53l45-24v41H7Z" fill="url(#occasion-envelope-brass)" stroke="#8b5429" strokeWidth="1.5" />
      <path d="m9 68 30-23m56 23L65 45M12 65v2h80v-2" fill="none" stroke="#f7d292" />
      <g className="occasion-wax">
        <path d="M52 46q4-2 7 2 4 1 3 5 3 4 0 7-1 5-6 5-4 3-7 0-5 0-6-5-3-3-1-7 0-4 5-5 1-3 5-2Z" fill="#a53220" stroke="#762416" />
        <circle cx="52" cy="56" r="6.4" fill="none" stroke="#dc9860" />
        <path d="M52 60c-4-2-5-4-5-6 3 0 4 1 5 3 1-2 2-3 5-3 0 2-1 4-5 6Zm0-3q-3-2 0-5 3 3 0 5Z" fill="#edc880" />
      </g>
    </svg>
  );
}

export default function OccasionPicker() {
  return (
    <section className="occasion-picker" aria-labelledby="occasion-picker-title">
      <header className="occasion-picker-heading">
        <InvitationOrnament />
        <h2 id="occasion-picker-title">What’s the <em>occasion?</em></h2>
      </header>
      <div className="occasion-picker-grid">
        {occasions.map(([label, occasion, art]) => (
          <button type="button" className="occasion-choice" key={occasion} data-plan-choice={occasion} data-occasion-planner={plannerKeys[art]} aria-pressed="false" aria-haspopup="dialog" aria-controls="planner-details">
            <span className="occasion-trace" aria-hidden="true"><i /><i /><i /><i /></span>
            <InvitationCorners />
            <span className="occasion-choice-seal" aria-hidden="true">✦</span>
            {art === "drinks" ? occasionArt.drinks("planner-invitation-glass") : occasionArt[art]}
            <span>{label}</span>
          </button>
        ))}
      </div>
      <div className="occasion-picker-separator" aria-hidden="true"><InvitationOrnament /></div>
      <button type="button" className="occasion-other" data-plan-choice="Other event" data-occasion-planner="other-occasion" aria-pressed="false" aria-haspopup="dialog" aria-controls="planner-details">
        <SealedInvitation />
        <span><strong>Discuss another occasion</strong><small>Tell us about your own celebration.</small></span>
        <span className="occasion-other-arrow" aria-hidden="true"><svg className="icon up-right"><use href="#arrow" /></svg></span>
      </button>
      <div className="occasion-next" hidden>
        <span role="status"></span><a href="#plan-title">Go to enquiry <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}
