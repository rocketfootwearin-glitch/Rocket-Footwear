import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const IMAGE = /\.(jpe?g|png|webp|avif)$/i;
const SIZE_KEY = { men: "m", gents: "m", m: "m", women: "w", ladies: "w", w: "w", kids: "k", k: "k" };
const SERIES_KEY = { acupressure: "a", a: "a", embossed: "e", e: "e" };
const natural = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

export function scanCatalogue(root) {
  const products = [];
  const warnings = [];
  if (!existsSync(root)) return { products, warnings: [`Folder not found: ${root}`] };

  for (const dir of readdirSync(root).sort(natural)) {
    const full = path.join(root, dir);
    if (dir.startsWith("_") || dir.startsWith(".") || !statSync(full).isDirectory()) continue;

    const code = dir.replace(/^ds[-_ ]?/i, "").trim();

    const files = readdirSync(full).filter((f) => IMAGE.test(f)).sort(natural);
    files.sort((a, b) => Number(/^cover\./i.test(b)) - Number(/^cover\./i.test(a)));
    const images = files.map((f) => encodeURI(`catalogue/${dir}/${f}`));
    if (!images.length) {
      warnings.push(`${dir}: no photos found, folder skipped`);
      continue;
    }

    let info = {};
    const infoFile = path.join(full, "info.json");
    if (existsSync(infoFile)) {
      try {
        info = JSON.parse(readFileSync(infoFile, "utf8"));
      } catch (e) {
        warnings.push(`${dir}/info.json is not valid JSON (${e.message})`);
      }
    } else {
      warnings.push(`${dir}: info.json is missing, using default details`);
    }

    const rawSizes = Array.isArray(info.sizes) ? info.sizes : String(info.sizes || "men,women,kids").split(",");
    const sizes = [...new Set(rawSizes.map((s) => SIZE_KEY[String(s).trim().toLowerCase()]).filter(Boolean))];

    products.push({
      code,
      folder: dir,
      name: info.name || `Design ${code}`,
      colour: info.colour || "",
      sizes,
      sole: info.sole || "",
      strap: info.strap || "",
      series: SERIES_KEY[String(info.series || "").trim().toLowerCase()] || "",
      images,
    });
  }
  return { products, warnings };
}

export default function catalogue() {
  const root = path.resolve("public/catalogue");
  const out = path.resolve("src/data/catalogue.generated.json");

  const build = () => {
    const { products, warnings } = scanCatalogue(root);
    const json = JSON.stringify(products, null, 2) + "\n";
    mkdirSync(path.dirname(out), { recursive: true });
    if (!existsSync(out) || readFileSync(out, "utf8") !== json) writeFileSync(out, json);
    warnings.forEach((w) => console.warn("[catalogue] warning:", w));
    console.log(`[catalogue] ${products.length} products loaded`);
  };

  return {
    name: "rocket-catalogue",
    buildStart: build,
    configureServer(server) {
      server.watcher.add(root);
      let timer;
      const onChange = (file) => {
        if (!path.resolve(file).startsWith(root)) return;
        clearTimeout(timer);
        timer = setTimeout(() => {
          build();
          server.ws.send({ type: "full-reload" });
        }, 300);
      };
      ["add", "change", "unlink", "addDir", "unlinkDir"].forEach((ev) => server.watcher.on(ev, onChange));
    },
  };
}