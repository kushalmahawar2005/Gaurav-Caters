import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en-IN">
      <Head>
        <link rel="icon" href="/assets/mark.svg" type="image/svg+xml" />
        <link
          rel="preload"
          href="/assets/fonts/playfair.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={process.env.NEXT_PUBLIC_SITE_STYLES || "/styles.css"} />
      </Head>
      <body id="top">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
