const columns = { food: 0, service: 1, counters: 2, dhaba: 3 };

export default function ServiceNavigationArt({ service }) {
  return (
    <svg className="service-nav-art" data-service-art={service} viewBox="0 0 62 62" width="62" height="62" aria-hidden="true" focusable="false">
      <svg className="service-nav-art-motion" width="62" height="62" viewBox="0 0 62 62" overflow="hidden">
        <g className="service-nav-frames">
          <image href="/assets/art/services-navigation/service-actions.webp" x={-62 * columns[service]} width="248" height="186" />
        </g>
      </svg>
      {(service === "food" || service === "dhaba") &&
        <path className="service-nav-steam" d="M30 26c-3-4 3-6 0-10m6 10c-2-3 3-5 1-8" fill="none" stroke="#a8722e" strokeWidth="1.3" strokeLinecap="round" />}
    </svg>
  );
}
