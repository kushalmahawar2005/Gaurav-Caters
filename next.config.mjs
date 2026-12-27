import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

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

  return { ...config, output: "export" };
}
