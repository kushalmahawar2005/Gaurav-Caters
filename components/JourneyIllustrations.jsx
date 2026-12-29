const ink = "#803a27";
const gold = "#d5a24c";
const cream = "#fff0cf";
const rust = "#b64a32";

function Globe() {
  return (
    <>
      <path d="M72 21A30 30 0 1 1 28 62m22 12v9m-16 4q17-10 34 0Z" fill={gold} />
      <circle cx="47" cy="42" r="26" fill={cream} />
      <path d="m28 30 8-7 10-2 5 7-7 7-7 1-3 7-9-4Zm15 18 7-4 7 5-3 8-7 5-4-7Zm11-16 7-6 9 6 2 10-10 2-5-5Z" fill={rust} />
      <path d="M21 42h52M26 31q21 8 42 0M26 53q21-8 42 0M47 16c-14 11-14 40 0 52m0-52c14 11 14 40 0 52" fill="none" stroke="#a56a38" strokeWidth=".85" />
      <path d="m18 64 2 4-2 4-2-4Zm60 3 2 4-2 4-2-4Z" fill={gold} />
    </>
  );
}

const drawings = {
  calendar: (
    <>
      <path d="M16 32q4-12 15-14l17-9 17 9q11 2 15 14v48H16Z" fill={rust} />
      <path d="M21 36h54v39H21Z" fill={cream} />
      <path d="M25 39h46v32H25ZM34 48h28m-28 8h28m-28 8h28" fill="none" stroke="#aa7440" />
      <path d="M27 33v-9q4-5 8 0v9m26 0v-9q4-5 8 0v9" fill={gold} />
      <path d="M48 31q-10-2-10-8 8 0 10 5 2-5 10-5 0 6-10 8Zm0-4q-5-4 0-9 5 5 0 9Z" fill={gold} />
      <path d="m32 48 4-3 4 3-4 3Zm24 16 4-3 4 3-4 3Z" fill={rust} />
    </>
  ),
  thali: (
    <>
      <path d="m7 72 12-13 16-5 5 10-12 11-8 8Zm82 0L77 59l-16-5-5 10 12 11 8 8Z" fill={rust} />
      <path d="M20 65c9-7 13-14 17-12q5 2 0 7l-3 4 13-6 5 7-19 12H23Zm56 0c-9-7-13-14-17-12q-5 2 0 7l3 4-13-6-5 7 19 12h10Z" fill="#d99b6f" />
      <circle cx="48" cy="42" r="29" fill={gold} /><circle cx="48" cy="42" r="24" fill={cream} />
      <circle cx="39" cy="34" r="7" fill={rust} /><circle cx="55" cy="31" r="6" fill={gold} /><circle cx="59" cy="47" r="7" fill="#818052" />
      <path d="M31 48q4-7 12-6 7 3 9 11-6 8-17 3Z" fill="#edc681" />
      <path d="m36 32 3 4 3-4m10-2h5m-2 18 4-3 3 3m-28 4 11-3" fill="none" />
      <path d="M14 73l6 5m62-5-6 5" stroke={cream} />
    </>
  ),
  globe: <Globe />,
  flight: (
    <>
      <Globe />
      <path d="M8 50C6 19 66 11 85 20" fill="none" strokeDasharray="3 4" stroke={rust} />
      <path d="m49 11 24 3 12-8q7-2 8 1 1 2-3 5l-15 8-2 12-5 2-1-11-8 3-5-3 8-5-15-3Z" fill={rust} stroke={ink} />
      <path d="m65 19 16-8" stroke={cream} />
    </>
  ),
  banquet: (
    <>
      <path d="M12 48h72v33H12Z" fill={rust} />
      <path d="M12 50q18 18 36 1 18 17 36-1v10q-18 16-36 0-18 16-36 0Z" fill={gold} />
      <path d="M10 45h76v7H10Z" fill={cream} />
      <path d="M15 43q1-11 12-11t12 11Zm45 0q1-11 12-11t12 11Z" fill={gold} />
      <path d="M25 32v-4h4v4m41 0v-4h4v4M13 44h28m17 0h28" />
      <path d="m43 31 2 12h7l2-12Z" fill={gold} /><path d="M48 31V18m0 12-7-7m7 7 7-7" fill="none" />
      <path d="M48 20q-5-3 0-8 5 5 0 8Zm-7 5q-6 0-6-6 6 0 6 6Zm14 0q6 0 6-6-6 0-6 6Z" fill={rust} />
      <path d="M23 72l3-4 3 4-3 4Zm22 0 3-4 3 4-3 4Zm22 0 3-4 3 4-3 4Z" fill={cream} />
    </>
  ),
  chefs: (
    <>
      <path d="M9 73V60q0-14 16-17h4q15 4 16 17v13Zm42 0V60q1-13 16-17h4q16 3 16 17v13Z" fill={cream} />
      <path d="m19 48 8 8 8-8m26 0 8 8 8-8M27 56v14m42-14v14" fill="none" />
      <path d="M16 29h22v10q-3 10-11 10t-11-10Zm42 0h22v10q-3 10-11 10t-11-10Z" fill="#dc9b6b" />
      <path d="M16 31v-8q-6-7 3-10 3-7 9-4 6-3 9 4 9 3 1 10v8Zm42 0v-8q-6-7 3-10 3-7 9-4 6-3 9 4 9 3 1 10v8Z" fill={cream} />
      <path d="M16 26h22m20 0h22M20 38h2m10 0h2m28 0h2m10 0h2" />
      <path d="M30 73q1-16 18-18 17 2 18 18Z" fill={gold} />
      <path d="M45 56v-4h6v4m-15 13q4-8 12-10" fill="none" />
      <path d="M23 73h50l-5 5H28Z" fill={rust} />
      <path d="M15 70q9-1 14 4l-3 4q-9-1-14-6Zm66 0q-9-1-14 4l3 4q9-1 14-6Z" fill="#dc9b6b" />
    </>
  ),
};

export function ServedIllustration({ kind }) {
  if (kind === "wedding") return <img className="journey-served-art" src="assets/art/wedding.svg" alt="" width="88" height="82" />;
  return (
    <svg className="journey-served-art" viewBox="0 0 96 96" width="96" height="96" aria-hidden="true" focusable="false"
      fill="none" stroke={ink} strokeWidth="1.45" strokeLinejoin="round" strokeLinecap="round">
      {drawings[kind]}
    </svg>
  );
}

export function ServedBoundary() {
  return (
    <div className="journey-served-frame" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <rect x=".3" y=".3" width="99.4" height="99.4" pathLength="1" vectorEffect="non-scaling-stroke" />
        <rect x=".7" y="1.1" width="98.6" height="97.8" pathLength="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <i /><i /><i /><i />
    </div>
  );
}
