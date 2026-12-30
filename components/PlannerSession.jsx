import { useEffect, useRef, useState } from "react";
import styles from "./WeddingPlanner.module.css";

// The in-memory copy keeps close/reopen working when browser storage is blocked.
const fallback = new Map();

export function usePlannerSession(occasion, snapshot, restore) {
  const key = `gaurav:planner:v1:${occasion}`;
  const [pending, setPending] = useState(null);
  const active = useRef(false);
  const changed = useRef(false);
  const fresh = useRef(null);
  const latest = useRef(snapshot);
  useEffect(() => { latest.current = snapshot; });

  function save() {
    if (!active.current || !changed.current) return;
    const data = latest.current;
    fallback.set(key, data);
    try { sessionStorage.setItem(key, JSON.stringify(data)); } catch { /* Memory remains available. */ }
  }

  useEffect(() => {
    const hidden = () => { if (document.hidden) save(); };
    window.addEventListener("pagehide", save);
    document.addEventListener("visibilitychange", hidden);
    return () => {
      save();
      window.removeEventListener("pagehide", save);
      document.removeEventListener("visibilitychange", hidden);
    };
  }, [key]);

  function open(defaults) {
    fresh.current = defaults;
    let saved = fallback.get(key);
    if (!saved) {
      try { saved = JSON.parse(sessionStorage.getItem(key)); } catch { /* Missing or unavailable draft. */ }
    }
    changed.current = false;
    if (saved && Number.isInteger(saved.step) && saved.step >= 0 && saved.step <= 3 &&
        Object.keys(defaults).every(field => field in saved)) {
      active.current = false;
      setPending(saved);
    } else {
      active.current = true;
      setPending(null);
      restore(defaults);
    }
  }

  function choose(resume) {
    if (!resume) {
      fallback.delete(key);
      try { sessionStorage.removeItem(key); } catch { /* Storage may be unavailable. */ }
    }
    active.current = true;
    changed.current = resume;
    restore(resume ? pending : fresh.current);
    setPending(null);
  }

  function close() {
    save();
    active.current = false;
  }

  return { pending, open, choose, close, markChanged: () => { changed.current = true; } };
}

export function ResumePlan({ choose }) {
  const primary = useRef(null);
  useEffect(() => { primary.current.focus({ preventScroll: true }); }, []);
  return <section className={styles.stage}>
    <h3>Continue your unfinished plan?</h3>
    <p className={styles.intro}>Your selections and enquiry are saved for this browser session.</p>
    <div className={styles.actions}>
      <button className={styles.back} type="button" onClick={() => choose(false)}>Start a new plan</button>
      <button ref={primary} className={styles.primary} type="button" onClick={() => choose(true)}>Continue my plan</button>
    </div>
  </section>;
}
