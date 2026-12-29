import { occasionArt } from "./OccasionArt";

export const occasions = [
  ["Weddings", "Wedding", "wedding"],
  ["Corporate Events", "Corporate event", "business"],
  ["Birthdays", "Birthday", "birthday"],
  ["Anniversaries", "Anniversary", "anniversary"],
  ["Private Parties", "Get-together", "drinks"],
  ["Religious Events", "Religious programme", "devotion"],
];

export function InvitationOrnament() {
  return (
      <div className="invitation-ornament" aria-hidden="true">
        <svg viewBox="0 0 56 34" width="56" height="34" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round">
          <path d="M28 27C18 20 21 10 28 3c7 7 10 17 0 24Z" fill="#eed1a1" />
          <path d="M28 27C16 26 9 18 9 9c9 2 15 7 19 18Zm0 0c12-1 19-9 19-18-9 2-15 7-19 18Z" />
          <path d="M28 27C17 32 7 27 3 19c8-1 14 0 19 5m6 3c11 5 21 0 25-8-8-1-14 0-19 5M21 32h14" />
        </svg>
      </div>
  );
}

export function InvitationCorners() {
  return <span className="invitation-corners" aria-hidden="true"><i /><i /><i /><i /></span>;
}

export default function RoyalInvitation() {
  return (
    <section className="royal-invitation" aria-labelledby="occasions-heading">
      <InvitationOrnament />
      <div className="invitation-heading">
        <h2 id="occasions-heading">Every occasion, beautifully served.</h2>
      </div>
      <div className="invitation-cards">
        {occasions.map(([label, occasion, art], index) => (
          <a
            key={occasion}
            className="invitation-card"
            style={{ "--invitation-delay": `${index * 60}ms` }}
            href="mailto:Caters.Gaurav@gmail.com"
            data-occasion={occasion}
            aria-haspopup="dialog"
          >
            <InvitationCorners />
            <span className="invitation-seal" aria-hidden="true">✦</span>
            {art === "drinks" ? occasionArt.drinks() : occasionArt[art]}
            <span className="invitation-label">{label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
