export function InvitationEnvelope() {
  return (
    <svg className="enquiry-art" viewBox="0 0 36 30" aria-hidden="true" focusable="false">
      <path d="M1 11h34v16H1z" fill="#8c2c1c" />
      <g className="invitation-insert">
        <path d="M7 14h22v12H7z" fill="#fff6e4" stroke="#b88a3f" />
        <path d="M9 17h4m10 0h4M10 22h16" stroke="#b88a3f" />
        <path d="m18 15 2 3-2 2-2-2Z" fill="#bc3515" />
      </g>
      <path d="M1 13l17 8 17-8v14H1z" fill="#edc880" stroke="#b88a3f" />
      <path d="m1 27 13-8m21 8-13-8" stroke="#a46b32" />
      <g className="envelope-flap">
        <path d="M1 11h34L19.5 22a2.5 2.5 0 0 1-3 0Z" fill="#fff6e4" stroke="#b88a3f" />
        <path d="m18 18 3 3-3 3-3-3Z" fill="#bc3515" />
        <circle cx="18" cy="21" r=".75" fill="#edc880" />
      </g>
    </svg>
  );
}

export function HospitalityCloche() {
  return (
    <svg className="enquiry-art" viewBox="0 0 36 32" aria-hidden="true" focusable="false">
      <path d="M1 23h34l-4 5H5z" fill="#aa7133" stroke="#673b1f" />
      <path d="M2 23h32M7 26h22" stroke="#edc880" />
      <g className="hospitality-food">
        <path d="M6 23q3-7 8-6 6-4 11 1 4-1 6 5Z" fill="#d17b2e" />
        <path d="M10 20q2-3 4 0m4-2q2-3 4 0m2 3q2-3 4 0" stroke="#fff0b4" strokeWidth="1.5" fill="none" />
        <path d="m14 21 2-3 2 2-2 2Zm8 0 2-2 2 2-2 1Z" fill="#48613b" />
      </g>
      <g className="hospitality-lid">
        <path d="M15 8V5q3-4 6 0v3" fill="#b88a3f" stroke="#734323" />
        <path d="M3 23a15 15 0 0 1 30 0Z" fill="#cf963f" stroke="#734323" />
        <path d="M7 20q3-8 11-9m4 1q5 2 7 8" fill="none" stroke="#f8dda5" strokeWidth="1.4" />
        <path d="M2 23h32" stroke="#734323" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export function HospitalityDecoration() {
  return (
    <div className="hospitality-decoration" aria-hidden="true">
      <span className="hospitality-frame" />
      <div className="hospitality-side">
        <img className="hospitality-vine" src="assets/art/vine.svg" alt="" width="334" height="470" />
        <img className="hospitality-dish" src="assets/art/culinary/rajasthani-thali.webp" alt="" loading="lazy" />
      </div>
      <div className="hospitality-side hospitality-side-right">
        <img className="hospitality-vine" src="assets/art/vine.svg" alt="" width="334" height="470" />
        <div className="hospitality-dish hospitality-covered-dish">
          <img src="assets/art/culinary/brass-cloche-lid.webp" alt="" width="192" height="143" loading="lazy" />
          <img src="assets/art/culinary/brass-serving-plate.webp" alt="" width="192" height="80" loading="lazy" />
        </div>
      </div>
    </div>
  );
}
