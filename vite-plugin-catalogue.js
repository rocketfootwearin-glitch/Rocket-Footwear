import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const IMAGE = /\.(jpe?g|png|webp|avif)$/i;
const FOR_KEY = { men: "m", gents: "m", gent: "m", male: "m", m: "m", women: "w", ladies: "w", lady: "w", female: "w", w: "w", kids: "k", kid: "k", children: "k", k: "k" };
const SERIES_KEY = { acupressure: "a", a: "a", embossed: "e", e: "e" };
const natural = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

/* info.txt field names (and the other names that also work) */
const FIELD = {
  name: "name",
  colour: "colour", color: "colour",
  for: "for", gender: "for", category: "for", "suitable for": "for", "available for": "for", target: "for", "target group": "for", "age group": "for", audience: "for",
  sizes: "sizes", size: "sizes",
  pattern: "pattern", design: "pattern",
  material: "material",
  care: "care", "care instructions": "care", "care instruction": "care", "wash care": "care",
  description: "description", about: "description", details: "description",
  series: "series",
  sole: "sole",
  strap: "strap",
};

/* Reads info.txt:   Name: Merlot Bloom   (one field per line; a long description can continue on the next lines) */
function parseTxt(text) {
  const out = {};
  let key = null;
  for (const raw of text.replace(/^\uFEFF/, "").split(/\r?\n/)) {
    // ** bold marks and "- " bullets (for example pasted from a chat) are ignored
    const line = raw.replace(/\*\*|__/g, "").replace(/^\s*[-•]\s+/, "").trim();
    if (!line || line.startsWith("#")) continue;
    const m = line.match(/^([A-Za-z ]+?)\s*:\s*(.*)$/);
    const field = m && FIELD[m[1].trim().toLowerCase()];
    if (field) {
      key = field;
      out[key] = m[2].trim();
    } else if (key) {
      out[key] = `${out[key]} ${line}`.trim();
    }
  }
  return out;
}

/* Reads home.txt / collection.txt: one catalogue number per line (DS-015, 015 or 15 all work). # starts a comment. */
const normCode = (s) => String(s).replace(/^ds[-_ ]?/i, "").replace(/^0+/, "").trim().toLowerCase();
function parseList(file, products, label, warnings) {
  if (!existsSync(file)) return [];
  const wanted = readFileSync(file, "utf8")
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((l) => l.replace(/#.*/, "").trim())
    .flatMap((l) => l.split(/[,\s]+/))
    .filter(Boolean);
  const codes = [];
  for (const w of wanted) {
    const p = products.find((x) => normCode(x.code) === normCode(w));
    if (!p) warnings.push(`${label}: "${w}" has no catalogue folder, ignored`);
    else if (!codes.includes(p.code)) codes.push(p.code);
  }
  return codes;
}

export function scanCatalogue(root) {
  const products = [];
  const warnings = [];
  if (!existsSync(root)) return { products, home: [], collection: [], warnings: [`Folder not found: ${root}`] };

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

    // info.txt is preferred; info.json (older format) still works
    let info = {};
    const txt = path.join(full, "info.txt");
    const json = path.join(full, "info.json");
    if (existsSync(txt)) {
      info = parseTxt(readFileSync(txt, "utf8"));
    } else if (existsSync(json)) {
      try {
        const j = JSON.parse(readFileSync(json, "utf8"));
        info = { ...j };
        if (Array.isArray(j.sizes)) info.sizes = j.sizes.join(", ");
        if (Array.isArray(j.for)) info.for = j.for.join(", ");
      } catch (e) {
        warnings.push(`${dir}/info.json is not valid JSON (${e.message})`);
      }
    } else {
      warnings.push(`${dir}: info.txt is missing, using default details`);
    }

    // Who is it for (used by the Gents / Ladies / Kids filters)
    const words = (s) => String(s || "").split(/[,/&]+|\band\b/i).map((s) => s.trim().toLowerCase()).filter(Boolean);
    const forWords = words(info.for);
    const sizeWords = words(info.sizes);
    const legacySizes = sizeWords.length > 0 && sizeWords.every((w) => FOR_KEY[w]); // old style: sizes: men, women, kids
    let cats = forWords.map((w) => FOR_KEY[w]).filter(Boolean);
    if (legacySizes) cats = cats.concat(sizeWords.map((w) => FOR_KEY[w]));
    if (!cats.length) {
      // guess from the size text, e.g. "Kids 1, 3, 6"
      const text = String(info.sizes || "").toLowerCase();
      if (/\b(men|gents?)\b/.test(text)) cats.push("m");
      if (/\b(women|ladies)\b/.test(text)) cats.push("w");
      if (/\bkids?\b/.test(text)) cats.push("k");
    }
    if (!cats.length) {
      // last guess: words in the name and description, e.g. "everyday flip-flop for men"
      const text = `${info.name || ""} ${info.description || ""}`.toLowerCase().replace(/['’]s\b/g, "s");
      if (/\b(men|mens|gents?|male)\b/.test(text)) cats.push("m");
      if (/\b(women|womens|ladies|lady|female)\b/.test(text)) cats.push("w");
      if (/\b(kids?|children|childrens|child|boys?|girls?|toddlers?|juniors?)\b/.test(text)) cats.push("k");
    }
    if (!cats.length) warnings.push(`${dir}: could not tell if it is for Men, Women or Kids, so it is not counted under Gents, Ladies or Kids (add  For: Men, Women or Kids  to info.txt)`);
    const sizes = [...new Set(cats)];

    products.push({
      code,
      folder: dir,
      name: info.name || `Design ${code}`,
      colour: info.colour || "",
      sizes, // m / w / k, for the filters
      sizeText: legacySizes ? "" : String(info.sizes || "").trim(), // exactly what you typed after "Sizes:"
      pattern: info.pattern || [info.sole, info.strap].filter(Boolean).join(", "),
      material: info.material || "",
      care: info.care || "",
      description: info.description || "",
      series: SERIES_KEY[String(info.series || "").trim().toLowerCase()] || "",
      images,
    });
  }

  const home = parseList(path.join(root, "home.txt"), products, "home.txt", warnings);
  const collection = parseList(path.join(root, "collection.txt"), products, "collection.txt", warnings);
  return { products, home, collection, warnings };
}

export default function catalogue() {
  const root = path.resolve("public/catalogue");
  const out = path.resolve("src/data/catalogue.generated.json");

  const build = () => {
    const { products, home, collection, warnings } = scanCatalogue(root);
    const json = JSON.stringify({ products, home, collection }, null, 2) + "\n";
    mkdirSync(path.dirname(out), { recursive: true });
    if (!existsSync(out) || readFileSync(out, "utf8") !== json) writeFileSync(out, json);
    warnings.forEach((w) => console.warn("[catalogue] warning:", w));
    console.log(`[catalogue] ${products.length} catalogues loaded, ${home.length || "default"} on home, ${collection.length || "all"} on collection`);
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