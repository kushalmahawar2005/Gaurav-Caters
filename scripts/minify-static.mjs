import { readFile, writeFile } from "node:fs/promises";
import postcss from "postcss";
import cssnano from "next/dist/compiled/cssnano-simple/index.js";
import terser from "next/dist/compiled/terser/bundle.min.js";

const script = new URL("../out/site.js", import.meta.url);
const stylesheet = new URL("../out/styles.css", import.meta.url);
const [js, css] = await Promise.all([readFile(script, "utf8"), readFile(stylesheet, "utf8")]);

// Next minifies its own bundles, but copies files from public/ verbatim.
const [minifiedJs, minifiedCss] = await Promise.all([
  terser.minify(js, { toplevel: false }),
  postcss([cssnano({ colormin: false, calc: false, normalizeUrl: false }, postcss)]).process(css, { from: undefined }),
]);
await Promise.all([writeFile(script, minifiedJs.code), writeFile(stylesheet, minifiedCss.css)]);
