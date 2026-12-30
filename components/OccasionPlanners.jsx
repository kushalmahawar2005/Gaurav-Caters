import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { InvitationCorners, InvitationOrnament } from "./RoyalInvitation";
import { ResumePlan, usePlannerSession } from "./PlannerSession";
import EnquiryDraft from "./EnquiryDraft";
import { occasionArt } from "./OccasionArt";
import WeddingPlanner, {
  Arrow, Artwork, ChoiceGrid, Progress, dateLabel, warmPlannerArt,
  fields, liveCounters, services, settings, toggleChoice,
} from "./WeddingPlanner";
import { occasionPlanners } from "./occasionPlannerData";
import { readFoodMenuVisit } from "./foodCateringContext";
import styles from "./WeddingPlanner.module.css";
import layout from "./OccasionPlanners.module.css";

const occasionEvent = "gaurav:open-occasion-planner";
const enquiryIllustrations = {
  "corporate-events": occasionArt.business,
  birthdays: occasionArt.birthday,
  anniversaries: occasionArt.anniversary,
  "private-parties": occasionArt.drinks("enquiry-invitation-glass"),
  "religious-events": occasionArt.devotion,
};
const counterIdeas = ["Rajasthani thali", "Dosa station", "Seasonal fruit", "Mocktail bar", "Live jalebi"];
const cateringIdeas = [
  ...liveCounters.map((item, index) => ({ ...item, name: counterIdeas[index], key: item.name })),
  ...settings,
];

export function OccasionPlannerLink({ planner, children, footer = false }) {
  return (
    <a className={footer ? undefined : styles.launch} href="mailto:Caters.Gaurav@gmail.com" aria-haspopup="dialog"
      onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const opened = !document.dispatchEvent(new CustomEvent(occasionEvent, {
          cancelable: true, detail: { key: planner, trigger: event.currentTarget },
        }));
        if (opened) event.preventDefault();
      }}>
      {children}{!footer && <Arrow />}
    </a>
  );
}

function ArtworkField({ art, label, children, large = false, showLabel = true }) {
  return (
    <label className={`${styles.field} ${large ? layout.editorial : ""}`}>
      <Artwork art={art} />
      {showLabel && <span>{label}</span>}
      {children}
    </label>
  );
}

function GuestCount({ name, art, value, onChange }) {
  const id = useId();
  const input = useRef(null);

  function step(direction) {
    if (direction > 0) input.current.stepUp();
    else input.current.stepDown();
    onChange(input.current.value);
  }

  return (
    <div className={layout.guestCard}>
      <InvitationCorners />
      <Artwork art={art} />
      <label htmlFor={id}>{name}</label>
      <div className={layout.guestStepper}>
        <button type="button" aria-label={`Decrease ${name.toLowerCase()}`} disabled={Number(value) <= 0} onClick={() => step(-1)}>−</button>
        <input ref={input} id={id} type="number" min="0" step="1" inputMode="numeric" placeholder="0" value={value}
          onChange={event => onChange(event.currentTarget.value)} />
        <button type="button" aria-label={`Increase ${name.toLowerCase()}`} onClick={() => step(1)}>+</button>
      </div>
    </div>
  );
}

function OccasionStep({ config, selected, setSelected, preview, setPreview, counts, setCounts, total, note, setNote }) {
  const { mode, options, writing, counter } = config;
  return (
    <>
      {mode === "counts" && <>
        <div className={layout.guestGrid}>
          {options.map(({ name, art }) => (
            <GuestCount key={name} name={name} art={art} value={counts[name] ?? ""}
              onChange={value => setCounts(previous => ({ ...previous, [name]: value }))} />
          ))}
        </div>
        <p className={layout.guestTotal} role="status">Total guests <strong>{total}</strong></p>
        <div className={styles.preview}>
          <Artwork art="dosa" />
          <div><h4>Menu idea</h4><p>Mini dosas and fresh fruit for children, with a live dosa station and coolers for adults.</p><small>Sample idea, subject to confirmation.</small></div>
        </div>
      </>}
      {(mode === "single" || mode === "multiple") &&
        <ChoiceGrid items={options} selected={selected} onPreview={options[0].description ? setPreview : undefined} celebration
          toggle={name => mode === "single" ? setSelected([name]) : toggleChoice(setSelected, name)} />}
      {preview?.description && (
        <div className={styles.preview}>
          <Artwork art={preview.art} />
          <div>
            <small>{preview.heading ? preview.name : `${preview.note} · Suggested timing`}</small>
            <h4>{preview.heading || preview.name}</h4>
            <p>{preview.description}</p>
          </div>
        </div>
      )}
      {counter && <p className={layout.status} role="status">{selected.length} {counter[selected.length === 1 ? 0 : 1]} selected <span aria-hidden="true">✦</span></p>}
      {writing && (
        <div className={mode === "writing" ? undefined : layout.preparation}>
          <ArtworkField art={writing.art} label={writing.label} large={mode === "writing"} showLabel={writing.label !== config.heading}>
            <textarea aria-label={writing.label} placeholder={writing.placeholder} rows={4} maxLength={1200} value={note} onChange={event => setNote(event.target.value)} />
          </ArtworkField>
        </div>
      )}
    </>
  );
}

function OccasionPlanner({ plannerKey, config, request }) {
  const dialog = useRef(null);
  const scroller = useRef(null);
  const heading = useRef(null);
  const [step, setStep] = useState(0);
  const [preview, setPreview] = useState(config.options?.[0]);
  const [selected, setSelected] = useState([]);
  const [counts, setCounts] = useState({});
  const [note, setNote] = useState("");
  const [service, setService] = useState(services.includes(request.service) ? request.service : services[0]);
  const [catering, setCatering] = useState(() => Object.fromEntries((request.counters ?? []).map(name => [name, "counter"])));
  const [details, setDetails] = useState({});
  const [draftEdit, setDraftEdit] = useState(null);
  const [enquiryHeight, setEnquiryHeight] = useState(0);
  const progressLabels = useMemo(() => [config.step, "Catering", "Event details", "Enquiry"], [config.step]);
  const birthday = config.mode === "counts";
  const session = usePlannerSession(plannerKey, { step, selected, counts, note, service, catering, details, draftEdit, enquiryHeight, previewName: preview?.name ?? "" }, plan => {
    setStep(plan.step);
    setSelected(plan.selected);
    setCounts(plan.counts);
    setNote(plan.note);
    setService(plan.service);
    setCatering(plan.catering);
    setDetails(plan.details);
    setDraftEdit(plan.draftEdit);
    setEnquiryHeight(plan.enquiryHeight);
    setPreview(config.options?.find(item => item.name === plan.previewName) ?? config.options?.[0]);
  });

  const guestTotal = ["Children", "Adults"].reduce((sum, name) => {
    const count = Number(counts[name]);
    return sum + (Number.isSafeInteger(count) && count >= 0 ? count : 0);
  }, 0);
  const now = new Date();
  const earliestDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const intro = [config.intro, "Choose ideas to discuss with the team. Menus are not confirmed yet.", "Share the details you already know."][step];

  useEffect(() => {
    session.open({
      step: 0, selected: [], counts: {}, note: "", previewName: config.options?.[0]?.name ?? "",
      service: request.counters ? "Live counters" : readFoodMenuVisit(request.trigger) !== null ? "Food catering" : services.includes(request.service) ? request.service : services[0],
      catering: Object.fromEntries((request.counters ?? []).map(name => [name, "counter"])),
      details: {}, draftEdit: null, enquiryHeight: 0,
    });
    dialog.current.showModal();
    scroller.current.scrollTop = 0;
    warmPlannerArt([...cateringIdeas, ...fields]);
  }, [request]);

  useEffect(() => {
    if (!dialog.current?.open || session.pending) return;
    scroller.current.scrollTop = 0;
    heading.current?.focus({ preventScroll: true });
  }, [step, session.pending]);

  const goTo = useCallback(next => {
    if (next === 3) setEnquiryHeight(scroller.current.clientHeight);
    setStep(next);
  }, []);

  function toggleCatering(name, group) {
    setCatering(previous => {
      const { [name]: existing, ...remaining } = previous;
      return existing ? remaining : { ...remaining, [name]: group };
    });
  }

  const summaries = config.options?.filter(item => selected.includes(item.name))
    .map(item => item.note ? `${item.name} (${item.note})` : item.name).join(", ");
  const summary = [
    [config.summaryLabel, summaries],
    [config.writing?.label, note.trim()],
    ...(birthday && Object.values(counts).some(value => value !== "") ? [
      ["Children", counts.Children || "0"], ["Adults", counts.Adults || "0"], ["Total guests", String(guestTotal)],
    ] : []),
    ["Catering service", service],
    ["Live counters", liveCounters.filter(item => catering[item.name] === "counter").map(item => item.name).join(", ")],
    ["Food & setting ideas", cateringIdeas.filter(item => catering[item.key ?? item.name] === "idea").map(item => item.name).join(", ")],
    ["City or venue", details.venue?.trim()],
    ["Event date", dateLabel(details.date)],
    ["Estimated guest count", birthday ? "" : details.guests],
    ["Name", details.name?.trim()],
    ["Special requirements", details.requirements?.trim()],
  ].filter(([, value]) => value);
  const titleId = `planner-title-${plannerKey}`;
  const headingId = `planner-step-${plannerKey}`;
  const occasion = config.lead || plannerKey === "other-occasion" ? config.name : config.accent.replace(/\b[a-z]/g, letter => letter.toUpperCase());

  return createPortal(
    <dialog ref={dialog} className={`${styles.dialog} ${layout.occasion}`} data-occasion-dialog={plannerKey} aria-labelledby={titleId}
      style={{ "--planner-art-gold": `url("#occasion-gold-${plannerKey}")` }}
      onClose={() => { session.close(); request.trigger?.focus({ preventScroll: true }); }}
      onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
      <div className={styles.scroller} ref={scroller} style={!session.pending && step === 3 ? { blockSize: `min(${enquiryHeight}px, 940px, 94dvh)` } : undefined}>
        <div className={styles.shell}>
          <InvitationCorners />
          <div className={styles.closeRow}><button type="button" className={styles.close} aria-label="Close planner" onClick={() => dialog.current.close()}>×</button></div>
          <header className={styles.header}><InvitationOrnament /><h2 id={titleId}>{config.lead || "Plan your"} <em>{config.accent}.</em></h2></header>
          {session.pending ? <ResumePlan choose={session.choose} /> : <>
            <Progress step={step} goTo={goTo} labels={progressLabels} title="Planning progress" />
          <section className={styles.stage} onClickCapture={session.markChanged} onChangeCapture={session.markChanged} aria-labelledby={headingId}>
            {step !== 3 && <h3 ref={heading} id={headingId} tabIndex={-1}>{[config.heading, "Curate your catering", "Tell us about your event"][step]}</h3>}
            {intro && <p className={styles.intro}>{intro}</p>}
            {step === 0 && (
              <form className={layout.firstStep} onSubmit={event => { event.preventDefault(); goTo(1); }}>
                <OccasionStep config={config} selected={selected} setSelected={setSelected} preview={preview} setPreview={setPreview}
                  counts={counts} setCounts={setCounts} total={guestTotal} note={note} setNote={setNote} />
                <div className={`${styles.actions} ${layout.forward}`}><button type="submit" className={styles.primary}>Continue to catering <Arrow /></button></div>
              </form>
            )}
            {step === 1 && <>
              <label className={styles.service}>Catering service
                <select value={service} onChange={event => setService(event.target.value)}>{services.map(name => <option key={name}>{name}</option>)}</select>
              </label>
              <h4 className={styles.subheading}>Live counters</h4>
              <ChoiceGrid items={liveCounters} selected={Object.keys(catering)} toggle={value => toggleCatering(value, "counter")} />
              <h4 className={styles.subheading}>Food &amp; setting ideas</h4>
              <ChoiceGrid items={cateringIdeas} selected={Object.keys(catering)} toggle={value => toggleCatering(value, "idea")} columns={5} />
              <div className={styles.actions}><button type="button" className={styles.back} onClick={() => goTo(0)}><Arrow /> Back</button>
                <button type="button" className={styles.primary} onClick={() => goTo(2)}>Continue to event details <Arrow /></button></div>
            </>}
            {step === 2 && (
              <form onSubmit={event => { event.preventDefault(); goTo(3); }}>
                <div className={styles.fields}>
                  {fields.map(({ art, label, ...field }) => {
                    if (birthday && field.name === "guests") return (
                      <div className={`${styles.field} ${layout.calculated}`} key="guests"><Artwork art="guests" />
                        <span>Total guests</span><p>{guestTotal} <small>From Celebration</small></p>
                      </div>
                    );
                    const attributes = { ...field, value: details[field.name] ?? "", onChange: event => {
                      const { name, value } = event.currentTarget;
                      setDetails(previous => ({ ...previous, [name]: value }));
                    } };
                    return (
                      <ArtworkField art={art} label={<>{label} {!field.required && <small>(optional)</small>}</>} key={field.name}>
                        {field.name === "requirements" ? <textarea {...attributes} rows={3} /> :
                          <input {...attributes} min={field.type === "date" ? earliestDate : field.min} />}
                      </ArtworkField>
                    );
                  })}
                </div>
                <div className={styles.actions}><button type="button" className={styles.back} onClick={() => goTo(1)}><Arrow /> Back</button>
                  <button type="submit" className={styles.primary}>Preview the enquiry <Arrow /></button></div>
              </form>
            )}
            {step === 3 && <EnquiryDraft occasion={occasion}
              illustration={enquiryIllustrations[plannerKey] ?? <Artwork art={config.writing?.art} />}
              summary={summary} service={service} venue={details.venue}
              introduction={`I’d like to discuss ${config.lead ? "a catering partnership" : `catering for my ${config.accent}`}.`}
              closing="Please confirm availability and share your recommendations."
              edit={draftEdit} onEdit={setDraftEdit} onEditDetails={() => goTo(2)}
              headingId={headingId} headingRef={heading} />}
          </section></>}
        </div>
      </div>
      <svg className={styles.filters} width="0" height="0" aria-hidden="true">
        <filter id={`occasion-gold-${plannerKey}`} colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="-.105 -.206 -.04 0 1  -.135 -.265 -.05 0 .90  -.15 -.295 -.055 0 .70  0 0 0 1 0" />
        </filter>
      </svg>
    </dialog>, document.body);
}

export default function OccasionPlanners({ page }) {
  const [requests, setRequests] = useState({});

  useEffect(() => {
    function open(event) {
      const { key, picker, trigger, counters } = event.detail;
      if (key === "weddings") {
        const wedding = document.getElementById("wedding-planner");
        const launch = document.querySelector('[aria-controls="wedding-planner"]:enabled');
        if (!wedding || !launch) return;
        event.preventDefault();
        if (picker) {
          picker.dataset.plannerHandoff = "";
          picker.close();
        }
        wedding.addEventListener("close", () => requestAnimationFrame(() => trigger?.focus({ preventScroll: true })), { once: true });
        if (counters) launch.dataset.liveCounterChoices = JSON.stringify(counters);
        launch.click();
        return;
      }
      if (!Object.hasOwn(occasionPlanners, key)) return;
      event.preventDefault();
      if (picker) {
        picker.dataset.plannerHandoff = "";
        picker.close();
      }
      setRequests(previous => ({ ...previous, [key]: event.detail }));
    }
    document.addEventListener(occasionEvent, open);
    return () => document.removeEventListener(occasionEvent, open);
  }, []);

  return (
    <>
      {page !== "services" && <div hidden><WeddingPlanner /></div>}
      {Object.entries(requests).map(([key, request]) =>
        <OccasionPlanner key={key} plannerKey={key} config={occasionPlanners[key]} request={request} />)}
    </>
  );
}
