import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

function assetUrl(name) {
  const content = readFileSync(new URL(`./public/${name}`, import.meta.url));
  const revision = createHash("sha256").update(content).digest("hex").slice(0, 12);
  return `/${name}?v=${revision}`;
}

export default function configure(phase) {
  const config = {
    poweredByHeader: false,
    devIndicators: false,
    ...(process.env.CODEX_PREVIEW_HOST
      ? { allowedDevOrigins: [process.env.CODEX_PREVIEW_HOST] }
      : {}),
  };

  if (phase === PHASE_DEVELOPMENT_SERVER) {
    return {
      ...config,
      async rewrites() {
        return [
          { source: "/index.html", destination: "/" },
          { source: "/services.html", destination: "/services" },
          { source: "/journey.html", destination: "/journey" },
        ];
      },
    };
  }

  return {
    ...config,
    output: "export",
    env: {
      NEXT_PUBLIC_SITE_SCRIPT: assetUrl("site.js"),
      NEXT_PUBLIC_SITE_STYLES: assetUrl("styles.css"),
    },
  };
}
