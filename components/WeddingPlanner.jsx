import { memo, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { occasionArt } from "./OccasionArt";
import { ResumePlan, usePlannerSession } from "./PlannerSession";
import EnquiryDraft from "./EnquiryDraft";
import { InvitationCorners, InvitationOrnament } from "./RoyalInvitation";
import { readFoodMenuVisit } from "./foodCateringContext";
import styles from "./WeddingPlanner.module.css";

const steps = ["Celebrations", "Catering", "Event details", "Enquiry"];
const celebrations = [
  { name: "Haldi", idea: "A daytime lunch", sample: "Fresh fruit, light dosas and chilled lime coolers.", art: "haldi" },
  { name: "Mehendi", idea: "As guests mingle", sample: "A chaat counter and pomegranate mocktails, with small portions that are easy to carry.", art: "mehendi" },
  { name: "Sangeet", idea: "Between performances", sample: "Live dosas and small plates, followed by hot jalebis.", art: "sangeet" },
  { name: "Wedding", idea: "A Rajasthani feast", sample: "Moti Roti, dal and seasonal vegetables with the Bijainagar Dhaba counter." },
  { name: "Reception", idea: "A relaxed evening", sample: "Welcome drinks, a vegetarian buffet and a live sweet counter.", art: "reception" },
];
export const services = ["Full catering", "Food catering", "Service catering", "Live counters", "Bijainagar Dhaba", "Help me choose"];
export const liveCounters = [
  { name: "Rajasthani", art: "rajasthani", note: "Traditional flavours" },
  { name: "South Indian", art: "dosa", note: "Fresh dosa station" },
  { name: "Fresh fruit", art: "fresh-fruit", note: "Seasonal displays" },
  { name: "Mocktail bar", art: "mocktail", note: "Refreshing coolers" },
  { name: "Live jalebi", art: "jalebi", note: "Warm festive sweets" },
];
export const settings = [
  { name: "Bijainagar Dhaba", art: "dhaba", note: "Moti Roti tradition" },
  { name: "Garden dining", art: "garden", note: "A relaxed outdoor setting" },
  { name: "Courtyard buffet", art: "courtyard", note: "An elegant evening spread" },
  { name: "Small plates", art: "small-plates", note: "Bites to share" },
];
export const fields = [
  { name: "venue", label: "City or venue", art: "venue", placeholder: "City or venue name", autoComplete: "address-level2", required: true, pattern: ".*\\S.*", maxLength: 120 },
  { name: "date", label: "Event date", art: "calendar", type: "date" },
  { name: "guests", label: "Estimated guest count", art: "guests", type: "number", min: 1, inputMode: "numeric", placeholder: "e.g. 150" },
  { name: "name", label: "Name", art: "writing-tray", autoComplete: "name", placeholder: "Your name", maxLength: 100 },
  { name: "requirements", label: "Special requirements", art: "writing-tray", placeholder: "Tell us about the event, dietary preferences or special arrangements", maxLength: 1200 },
];
const artwork = {
  rajasthani: "/assets/art/culinary/rajasthani-thali.webp",
  dosa: "/assets/art/culinary/south-indian-dosa.webp",
  mocktail: "/assets/art/culinary/fruit-mocktails.webp",
};
export const artSource = art => art.startsWith("/") ? art : artwork[art] ?? `/assets/art/wedding-planner/${art}.webp`;

const warmedArtwork = new Set();
export function warmPlannerArt(options) {
  for (const { art } of options) {
    const src = artSource(art);
    if (warmedArtwork.has(src)) continue;
    warmedArtwork.add(src);
    const image = new Image();
    image.fetchPriority = "low";
    image.addEventListener("error", () => warmedArtwork.delete(src), { once: true });
    image.src = src;
  }
}

export function Artwork({ art }) {
  if (!art) return <span className={styles.art}>{occasionArt.wedding}</span>;
  return <span className={styles.art}><img src={artSource(art)} alt="" decoding="async" /></span>;
}

export function Arrow() {
  return <svg className="icon" aria-hidden="true"><use href="#arrow" /></svg>;
}

export const Progress = memo(function Progress({ step, goTo, labels = steps, title = "Wedding planning progress" }) {
  return (
    <ol className={styles.progress} aria-label={title}>
      {labels.map((label, index) => (
        <li key={label} data-complete={index < step || undefined}>
          <button type="button" disabled={index >= step} aria-current={index === step ? "step" : undefined} onClick={() => goTo(index)}>
            <span className={styles.stepDiamond}><span>{index + 1}</span></span>
            <span>{label}</span>
          </button>
          {index < labels.length - 1 && <span className={styles.connector} aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
});

export function ChoiceGrid({ items, selected, toggle, onPreview, celebration, columns = items.length }) {
  return (
    <div className={styles.choices} data-columns={columns}>
      {items.map(option => (
        <button key={option.name} type="button" className={styles.choice} data-celebration={celebration || undefined}
          aria-pressed={selected.includes(option.key ?? option.name)}
          onPointerEnter={onPreview ? event => { if (event.pointerType === "mouse" || event.pointerType === "pen") onPreview(option); } : undefined}
          onFocus={onPreview ? () => onPreview(option) : undefined}
          onClick={() => { onPreview?.(option); toggle(option.key ?? option.name); }}>
          <InvitationCorners />
          <Artwork art={option.art} />
          <span>{option.name}</span>
          {option.note && <small>{option.note}</small>}
          <span className={styles.star} aria-hidden="true">✦</span>
        </button>
      ))}
    </div>
  );
}

export function toggleChoice(update, value) {
  update(selected => selected.includes(value) ? selected.filter(item => item !== value) : [...selected, value]);
}

export function dateLabel(date) {
  return date ? new Date(date + "T12:00:00").toLocaleDateString("en-IN", { dateStyle: "long" }) : "";
}

export default function WeddingPlanner() {
  const dialog = useRef(null);
  const trigger = useRef(null);
  const scroller = useRef(null);
  const heading = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(0);
  const [preview, setPreview] = useState(celebrations[3]);
  const [functions, setFunctions] = useState(["Wedding"]);
  const [service, setService] = useState(services[0]);
  const [counters, setCounters] = useState([]);
  const [ideas, setIdeas] = useState([]);
  const [details, setDetails] = useState({});
  const [draftEdit, setDraftEdit] = useState(null);
  const [enquiryHeight, setEnquiryHeight] = useState(0);
  const [earliestDate, setEarliestDate] = useState("");

  const session = usePlannerSession("weddings", { step, functions, service, counters, ideas, details, draftEdit, enquiryHeight, previewName: preview?.name ?? "" }, plan => {
    setStep(plan.step);
    setFunctions(plan.functions);
    setService(plan.service);
    setCounters(plan.counters);
    setIdeas(plan.ideas);
    setDetails(plan.details);
    setDraftEdit(plan.draftEdit);
    setEnquiryHeight(plan.enquiryHeight);
    setPreview(celebrations.find(item => item.name === plan.previewName) ?? celebrations[3]);
  });

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!dialog.current?.open || session.pending) return;
    scroller.current.scrollTop = 0;
    heading.current?.focus({ preventScroll: true });
  }, [step, session.pending]);

  function openPlanner() {
    const liveCounterChoices = trigger.current.dataset.liveCounterChoices;
    delete trigger.current.dataset.liveCounterChoices;
    session.open({
      step: 0, functions: ["Wedding"], previewName: celebrations[3].name,
      service: liveCounterChoices ? "Live counters" : readFoodMenuVisit(trigger.current) !== null ? "Food catering" : services[0],
      counters: liveCounterChoices ? JSON.parse(liveCounterChoices) : [], ideas: [], details: {}, draftEdit: null, enquiryHeight: 0,
    });
    const now = new Date();
    setEarliestDate(new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
    dialog.current.showModal();
    scroller.current.scrollTop = 0;
    warmPlannerArt([...liveCounters, ...settings, ...fields]);
  }

  const summary = [
    ["Celebrations", celebrations.filter(item => functions.includes(item.name)).map(item => item.name).join(", ")],
    ["Catering service", service],
    ["Live counters", counters.join(", ")],
    ["Food & setting ideas", ideas.join(", ")],
    ["City or venue", details.venue?.trim()],
    ["Event date", dateLabel(details.date)],
    ["Estimated guest count", details.guests],
    ["Name", details.name?.trim()],
    ["Special requirements", details.requirements?.trim()],
  ].filter(([, value]) => value);

  return (
    <>
      <button ref={trigger} type="button" className={styles.launch} aria-haspopup="dialog" aria-controls={mounted ? "wedding-planner" : undefined} disabled={!mounted} onClick={openPlanner}>
        Plan your wedding <Arrow />
      </button>
      {mounted && createPortal(<dialog ref={dialog} id="wedding-planner" className={styles.dialog} aria-labelledby="wedding-planner-title"
        onClose={() => { session.close(); trigger.current.focus({ preventScroll: true }); }}
        onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
        <div ref={scroller} className={styles.scroller} style={!session.pending && step === 3 ? { blockSize: `min(${enquiryHeight}px, 940px, 94dvh)` } : undefined}>
          <div className={styles.shell}>
            <InvitationCorners />
            <div className={styles.closeRow}>
              <button type="button" className={styles.close} aria-label="Close Wedding Planner" onClick={() => dialog.current.close()}>×</button>
            </div>
            <header className={styles.header}>
              <InvitationOrnament />
              <h2 id="wedding-planner-title">Plan your <em>wedding.</em></h2>
              <p>Choose the celebrations and catering ideas that feel right for your day.</p>
            </header>
            {session.pending ? <ResumePlan choose={session.choose} /> : <>
            <Progress step={step} goTo={setStep} />
            <section className={styles.stage} onClickCapture={session.markChanged} onChangeCapture={session.markChanged} aria-labelledby="wedding-step-title">
              {step !== 3 && <>
                <h3 ref={heading} id="wedding-step-title" tabIndex={-1}>{["Choose your celebrations", "Curate your catering", "Tell us about your event"][step]}</h3>
                <p className={styles.intro}>{["Select one or more wedding functions.", "Choose ideas to discuss with the team. Menus are not confirmed yet.", "Share the details you already know."][step]}</p>
              </>}
              {step === 0 && <>
                <ChoiceGrid items={celebrations} selected={functions} toggle={value => toggleChoice(setFunctions, value)} onPreview={setPreview} celebration />
                <div className={styles.preview}>
                  <Artwork art={preview.art} />
                  <div><small>{preview.name}</small><h4>{preview.idea}</h4><p>{preview.sample} These are sample ideas to discuss with Gaurav Caters.</p></div>
                </div>
                <div className={styles.actions}>
                  <p role="status">{functions.length} {functions.length === 1 ? "function" : "functions"} selected <span aria-hidden="true">✦</span></p>
                  <button type="button" disabled={!functions.length} className={styles.primary} onClick={() => setStep(1)}>Continue to catering <Arrow /></button>
                </div>
              </>}
              {step === 1 && <>
                <label className={styles.service}>Catering service
                  <select value={service} onChange={event => setService(event.target.value)}>
                    {services.map(option => <option key={option}>{option}</option>)}
                  </select>
                </label>
                <h4 className={styles.subheading}>Live counters</h4>
                <ChoiceGrid items={liveCounters} selected={counters} toggle={value => toggleChoice(setCounters, value)} />
                <h4 className={styles.subheading}>Food &amp; setting ideas</h4>
                <ChoiceGrid items={settings} selected={ideas} toggle={value => toggleChoice(setIdeas, value)} />
                <div className={styles.actions}>
                  <button type="button" className={styles.back} onClick={() => setStep(0)}><Arrow /> Back</button>
                  <button type="button" className={styles.primary} onClick={() => setStep(2)}>Continue to event details <Arrow /></button>
                </div>
              </>}
              {step === 2 && (
                <form onSubmit={event => {
                  event.preventDefault();
                  setEnquiryHeight(scroller.current.clientHeight);
                  setStep(3);
                }}>
                  <div className={styles.fields}>
                    {fields.map(({ art, label, ...field }) => {
                      const attributes = { ...field, value: details[field.name] ?? "", onChange: event => {
                        const { name, value } = event.currentTarget;
                        setDetails(previous => ({ ...previous, [name]: value }));
                      } };
                      return (
                        <label className={styles.field} key={field.name}>
                          <Artwork art={art} />
                          <span>{label} {!field.required && <small>(optional)</small>}</span>
                          {field.name === "requirements" ? <textarea {...attributes} rows={3} /> :
                            <input {...attributes} min={field.type === "date" ? earliestDate : field.min} />}
                        </label>
                      );
                    })}
                  </div>
                  <div className={styles.actions}>
                    <button type="button" className={styles.back} onClick={() => setStep(1)}><Arrow /> Back</button>
                    <button type="submit" className={styles.primary}>Preview the enquiry <Arrow /></button>
                  </div>
                </form>
              )}
              {step === 3 && <EnquiryDraft occasion="Wedding" illustration={<Artwork />} summary={summary} service={service} venue={details.venue}
                introduction="I would like to discuss catering for an upcoming wedding."
                closing="Please confirm menu availability and share your recommendations."
                edit={draftEdit} onEdit={setDraftEdit} onEditDetails={() => setStep(2)}
                headingId="wedding-step-title" headingRef={heading} />}
            </section></>}
          </div>
        </div>
        <svg className={styles.filters} width="0" height="0" aria-hidden="true">
          <filter id="wedding-art-gold" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="-.105 -.206 -.04 0 1  -.135 -.265 -.05 0 .90  -.15 -.295 -.055 0 .70  0 0 0 1 0" />
          </filter>
        </svg>
      </dialog>, document.body)}
    </>
  );
}
