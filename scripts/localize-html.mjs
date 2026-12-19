// One root layout serves both languages, so the export writes <html lang="bn">
// everywhere. Sets the right value on /en pages, so it is correct before any script.
// It also adds the font preloads the export leaves out: text waits for its font, so
// the font must arrive with the first paint, or the wait shows and the layout moves.
import { copyFileSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, sep } from "node:path";

const MEDIA = "out/_next/static/media";
const preload = (file) => `<link rel="preload" href="/_next/static/media/${file}" as="font" type="font/woff2" crossorigin="anonymous"/>`;
// The Bangla file is the larger of the two; English pages show too little Bangla to rush it.
const [bangla, latin] = readdirSync(MEDIA)
  .filter((file) => file.endsWith(".woff2"))
  .sort((a, b) => statSync(join(MEDIA, b)).size - statSync(join(MEDIA, a)).size);

let count = 0;
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      if (path !== join("out", "_next")) walk(path);
    } else if (name.endsWith(".html")) {
      const english = path.startsWith(join("out", "en") + sep);
      let html = readFileSync(path, "utf8");
      // The export may already carry a font preload; that must not skip the
      // lang fix, or every /en page ships lang="bn".
      if (english && html.includes('<html lang="bn"')) {
        html = html.replace('<html lang="bn"', '<html lang="en"');
        count++;
      }
      if (!html.includes('as="font"')) {
        html = html.replace("<head>", `<head>${english ? "" : preload(bangla)}${preload(latin)}`);
      }
      writeFileSync(path, html);
    }
  }
};
walk("out");
copyFileSync("out/en/404/index.html", "out/en/404.html");
console.log(`Set lang="en" on ${count} pages`);
