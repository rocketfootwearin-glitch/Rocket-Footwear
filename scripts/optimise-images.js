// Shrinks every photo in public/catalogue so the website loads fast.
// Usage:  npm run optimise
// - PNG and JPG photos become WebP (much smaller), at most 1200 px wide
// - photos that are already small are left alone
import { existsSync, readdirSync, renameSync, statSync, unlinkSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.join("public", "catalogue");
const MAX_WIDTH = 1200;
const QUALITY = 78;
const SMALL_ENOUGH = 250 * 1024; // a .webp under 250 KB and under 1200 px is not touched

const kb = (n) => `${Math.round(n / 1024)} KB`;
let before = 0;
let after = 0;
let changed = 0;

for (const dir of readdirSync(ROOT)) {
  const folder = path.join(ROOT, dir);
  if (dir.startsWith("_") || dir.startsWith(".") || !statSync(folder).isDirectory()) continue;

  for (const file of readdirSync(folder)) {
    if (!/\.(png|jpe?g|webp)$/i.test(file)) continue;
    const src = path.join(folder, file);
    const ext = path.extname(file).toLowerCase();
    const base = path.basename(file, path.extname(file));
    const target = path.join(folder, `${base}.webp`);
    const size = statSync(src).size;

    try {
      const meta = await sharp(src).metadata();
      if (ext === ".webp" && size <= SMALL_ENOUGH && (meta.width || 0) <= MAX_WIDTH) continue;

      if (ext !== ".webp" && existsSync(target)) {
        console.log(`SKIPPED  ${src}  (${base}.webp already exists in that folder, rename one of them)`);
        continue;
      }

      const temp = path.join(folder, `${base}.optimising.webp`);
      await sharp(src)
        .rotate() // fixes phone photos that are sideways
        .resize({ width: MAX_WIDTH, withoutEnlargement: true })
        .flatten({ background: "#ffffff" })
        .webp({ quality: QUALITY })
        .toFile(temp);

      const newSize = statSync(temp).size;
      if (ext === ".webp" && newSize >= size) {
        unlinkSync(temp); // not smaller, keep the original
        continue;
      }
      unlinkSync(src); // remove the big original
      renameSync(temp, target);

      before += size;
      after += newSize;
      changed++;
      console.log(`${src}  ${kb(size)} -> ${kb(newSize)}`);
    } catch (e) {
      console.log(`FAILED   ${src}  (${e.message})`);
    }
  }
}

console.log(`\n${changed} photos optimised. ${kb(before)} -> ${kb(after)} (saved ${kb(before - after)}).`);
if (!changed) console.log("Nothing to do: all photos are already small.");