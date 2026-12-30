export default function CateringBanner({ id, className = "", media, eyebrow, heading, accent = "Catering", headingSuffix, description, features, supportingContent, enquiry, gallery }) {
  const { label, ...enquiryLink } = enquiry;
  return (
    <section className={`food-catering-banner ${className}`.trim()} id={id} aria-labelledby={`${id}-title`}>
      <div className="food-catering-media">{media}</div>
      <div className="food-catering-inner">
        <div className="eyebrow"><i aria-hidden="true" />{eyebrow}</div>
        <h2 id={`${id}-title`}>{heading} <em>{accent}</em>{headingSuffix}</h2>
        <p>{description}</p>
        {features && <ul>
          {features.map(feature => (
            <li key={feature}>
              <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M10 1c3 2 4 5 2 8 3-3 6-2 7 1-1 3-4 4-7 1 2 3 1 6-2 8-3-2-4-5-2-8-3 3-6 2-7-1 1-3 4-4 7-1-2-3-1-6 2-8Z" /><circle cx="10" cy="10" r="1.6" fill="#6b2920" /></svg>
              {feature}
            </li>
          ))}
        </ul>}
        {supportingContent}
        <div className="food-catering-actions">
          <a className="button primary" {...enquiryLink}>{label} <svg className="icon" aria-hidden="true"><use href="#arrow" /></svg></a>
          <a className="button outline" href={gallery.href} data-gallery="cuisine" data-position={gallery.position}><svg className="icon" aria-hidden="true"><use href="#grid" /></svg> View gallery</a>
        </div>
      </div>
    </section>
  );
}
