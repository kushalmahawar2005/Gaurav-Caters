import { useEffect, useId, useRef, useState } from "react";
import { whatsAppUrl } from "./FloatingWhatsApp";
import buttons from "./WeddingPlanner.module.css";
import styles from "./EnquiryDraft.module.css";

function formatRow([label, value]) {
  return `${label}: ${value}`;
}

function draftFromPlan(summary, introduction, closing) {
  return ["Namaste Gaurav Caters,", "", introduction, "", ...summary.map(formatRow), "", closing, "", "Thank you."].join("\n");
}

function updateEditedDraft(edit, summary) {
  const previous = new Map(edit.summary);
  const latest = new Map(summary);
  const additions = [];
  let text = `\n${edit.text}\n`;

  // Refresh untouched plan rows and keep any prose or rows the customer rewrote.
  for (const label of new Set([...previous.keys(), ...latest.keys()])) {
    const before = previous.get(label);
    const after = latest.get(label);
    if (before === after) continue;

    const oldRow = `\n${formatRow([label, before])}\n`;
    const newRow = after === undefined ? "" : formatRow([label, after]);
    const existingRow = before === undefined ? -1 : text.indexOf(oldRow);
    if (existingRow !== -1) {
      text = text.slice(0, existingRow) + (newRow ? `\n${newRow}` : "") + text.slice(existingRow + oldRow.length - 1);
    } else if (newRow && !text.includes(`\n${newRow}\n`)) {
      additions.push(newRow);
    }
  }

  const updated = text.slice(1, -1);
  return additions.length
    ? [updated, ["Updated plan details:", ...additions].join("\n")].filter(Boolean).join("\n\n")
    : updated;
}

function Envelope() {
  return (
    <svg className={styles.actionArt} viewBox="0 0 28 24" aria-hidden="true">
      <rect x="2" y="5" width="24" height="16" rx="2" fill="#c78746" />
      <path d="M3 20 12 11l2 2 2-2 9 9Z" fill="#f4d395" />
      <path className={styles.flap} d="M3 6h22l-10 9a2 2 0 0 1-2 0Z" fill="#fff0cf" />
      <circle cx="14" cy="14" r="2" fill="#a43722" />
    </svg>
  );
}

function CopyArt() {
  return (
    <svg className={styles.actionArt} viewBox="0 0 28 24" aria-hidden="true">
      <rect x="5" y="2" width="14" height="17" rx="2" fill="#b88a3f" />
      <rect x="9" y="5" width="14" height="17" rx="2" fill="#fff0cf" stroke="#a45e32" />
      <path d="M12 10h8m-8 4h8m-8 4h5" stroke="#a45e32" strokeLinecap="round" />
    </svg>
  );
}

function Arrow({ back = false }) {
  return <svg className={`icon ${back ? styles.backArrow : styles.arrow}`} aria-hidden="true"><use href="#arrow" /></svg>;
}

export default function EnquiryDraft({
  occasion, illustration, summary, service, venue, introduction, closing, edit, onEdit, onEditDetails, headingId, headingRef,
}) {
  const id = useId();
  const field = useRef(null);
  const copyAttempt = useRef(0);
  const [copyStatus, setCopyStatus] = useState("");
  const rows = [["Occasion", occasion], ...summary];
  const draft = edit ? updateEditedDraft(edit, rows) : draftFromPlan(rows, introduction, closing);
  const planChanged = edit && (edit.summary.length !== rows.length ||
    rows.some(([label, value], index) => label !== edit.summary[index]?.[0] || value !== edit.summary[index]?.[1]));
  const planName = occasion === "Another Occasion" ? "occasion" : occasion.toLowerCase();
  const recipient = service === "Bijainagar Dhaba" ? "Bjnr.Dhaba@gmail.com" : "Caters.Gaurav@gmail.com";
  const subjectTitle = occasion === "Another Occasion" ? "Catering Enquiry"
    : occasion === "Catering Partnership" ? "Catering Partnership Enquiry" : `${occasion} Catering Enquiry`;
  const location = venue?.trim().replace(/\s+/g, " ");
  const subject = location ? `${subjectTitle} – ${location}` : subjectTitle;
  const body = draft.replace(/\r?\n/g, "\r\n");
  const email = `mailto:${recipient}?subject=${encodeURIComponent(subject.toWellFormed())}&body=${encodeURIComponent(body.toWellFormed())}`;
  const hasDraft = Boolean(draft.trim());

  useEffect(() => {
    if (copyStatus !== "Copied") return;
    const timeout = setTimeout(() => setCopyStatus(""), 2500);
    return () => clearTimeout(timeout);
  }, [copyStatus]);

  function changeDraft(value) {
    copyAttempt.current += 1;
    setCopyStatus("");
    onEdit(value === null ? null : { text: value, summary: rows });
  }

  async function copyDraft() {
    const attempt = ++copyAttempt.current;
    setCopyStatus("");
    try {
      await navigator.clipboard.writeText(draft);
      if (field.current && attempt === copyAttempt.current) setCopyStatus("Copied");
    } catch {
      if (!field.current || attempt !== copyAttempt.current) return;
      field.current.focus();
      field.current.select();
      setCopyStatus("Draft selected. Use your device’s copy command.");
    }
  }

  const emailButton = <><Envelope /><span>Open email draft</span><Arrow /></>;
  return (
    <div className={styles.enquiry}>
      <header className={styles.heading}>
        <div>
          <div className={styles.eyebrow}>Review your plan</div>
          <h3 id={headingId} ref={headingRef} tabIndex={-1}>Your <em>enquiry draft.</em></h3>
          <p>Review your selections and edit the message before sharing it with the team.</p>
        </div>
        <div className={styles.illustration} aria-hidden="true">{illustration}</div>
      </header>
      <div className={styles.columns}>
        <div className={styles.summary}>
          <h4>Your {planName} plan</h4>
          <dl>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </div>
        <div className={styles.draft}>
          <h4>Your message</h4>
          <label htmlFor={id}>Editable enquiry draft</label>
          {planChanged && <p className={styles.reviewNote} id={`${id}-review`}>Your plan changed. Review the updated details alongside your edits before sharing.</p>}
          <textarea id={id} ref={field} className={buttons.scrollbar} rows={10} value={draft} aria-describedby={planChanged ? `${id}-review` : undefined}
            onChange={event => changeDraft(event.target.value)} />
          <div className={styles.tools}>
            <a href={`mailto:${recipient}`}>{recipient}</a>
            {edit && <button type="button" onClick={() => changeDraft(null)}>Restore draft from plan</button>}
          </div>
        </div>
      </div>
      <div className={styles.footer}>
        <div>
          <button className={styles.edit} type="button" onClick={onEditDetails}><Arrow back /><span>Edit event details</span></button>
          <p className={styles.note}>Nothing has been sent yet. Open your email app or copy your enquiry to send it manually.</p>
        </div>
        <div className={styles.actions}>
          <button className={styles.copy} type="button" disabled={!hasDraft} onClick={copyDraft}>
            <CopyArt />
            <span className={styles.copyLabel}>
              <span className={styles.copySizer} aria-hidden="true">Copy enquiry</span>
              <span>{copyStatus === "Copied" ? "Copied" : "Copy enquiry"}</span>
            </span>
          </button>
          {hasDraft ? <a className={styles.copy} href={whatsAppUrl(draft)} target="_blank" rel="noopener noreferrer">
            <img src="/assets/whatsapp.svg" width="22" height="22" alt="" />Continue with WhatsApp
          </a> : <button className={styles.copy} type="button" disabled><img src="/assets/whatsapp.svg" width="22" height="22" alt="" />Continue with WhatsApp</button>}
          {hasDraft
            ? <a href={email} className={`${buttons.primary} ${styles.email}`}>{emailButton}</a>
            : <button type="button" disabled className={`${buttons.primary} ${styles.email}`}>{emailButton}</button>}
        </div>
        <p className={styles.copyStatus} role="status">{copyStatus}</p>
      </div>
    </div>
  );
}
