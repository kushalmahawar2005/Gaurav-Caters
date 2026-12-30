import { occasionArt } from "./OccasionArt";
import { occasionDetails } from "./OccasionDetails";
import { InvitationCorners, InvitationOrnament, occasions } from "./RoyalInvitation";
import WeddingPlanner from "./WeddingPlanner";
import { OccasionPlannerLink } from "./OccasionPlanners";
import { occasionPlanners } from "./occasionPlannerData";

const categories = occasions.map(([title, , art]) => {
  const detail = occasionDetails[art];
  return { title, art, planner: detail.target.replace(/^cater-/, ""), ...detail };
});

export default function EventsWeCater() {
  return (
    <section className="events-cater" id="events-we-cater" aria-labelledby="occasions-title">
      <div className="events-cater-heading">
        <InvitationOrnament />
        <h2 id="occasions-title">Events we <em>cater</em></h2>
      </div>
      <div className="events-cater-grid">
        {categories.map(({ target, title, art }, index) => (
          <button className="events-cater-card" type="button" key={target} id={target} aria-expanded="false" aria-controls="events-cater-panel" style={{ "--cater-delay": `${index * 45}ms` }}>
            <InvitationCorners />
            {art === "drinks" ? occasionArt.drinks("cater-invitation-glass") : occasionArt[art]}
            <span>{title}</span>
            <span className="events-cater-indicator" aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="events-cater-panel" id="events-cater-panel" role="region" hidden>
        {categories.map(({ target, title, description, points, planner }) => (
          <div className="events-cater-description" key={target} data-cater-description={target} aria-hidden="true">
            <h3>{title}</h3>
            <div className="events-cater-thread" aria-hidden="true" />
            <p>{description}</p>
            <ul>{points.map(point => <li key={point}>{point}</li>)}</ul>
            {planner === "weddings" ? <WeddingPlanner /> :
              <OccasionPlannerLink planner={planner}>Plan your {occasionPlanners[planner].accent}</OccasionPlannerLink>}
          </div>
        ))}
      </div>
    </section>
  );
}
