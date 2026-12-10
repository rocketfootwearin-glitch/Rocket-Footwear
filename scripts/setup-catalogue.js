import { copyFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const SIZE = { m: "men", w: "women", k: "kids" };
const PRODUCTS = [
  ["001", "Classic Bloom", "Royal Blue", "mwk", "Embossed floral sole", "Slim flat strap", ""],
  ["002", "Royal Comfort", "Royal Blue", "m", "Acupressure sole", "Wide textured strap", "acupressure"],
  ["003", "Ocean Dot", "Royal Blue", "w", "Acupressure sole", "Slim flat strap", "acupressure"],
  ["004", "Crimson Weave", "Red", "mwk", "Basket-weave pattern sole", "Wide textured strap", ""],
  ["005", "Ruby Bloom", "Red", "mwk", "Embossed floral sole", "Ribbed strap", ""],
  ["006", "Forest Trail", "Olive Green", "mwk", "Wave-pattern sole", "Wide textured strap", ""],
  ["007", "Heritage Tan", "Caramel Brown", "mwk", "Geometric-pattern sole", "Ribbed strap", ""],
  ["008", "Sandstone", "Tan", "k", "Embossed floral sole", "Patterned strap", ""],
  ["009", "Midnight Grip", "Black", "mwk", "Raised dot-pattern sole", "Woven-pattern strap", ""],
  ["010", "Meadow Bloom", "Moss Green", "w", "Floral and butterfly-embossed sole", "Slim flat strap", ""],
  ["011", "Merlot Bloom", "Wine", "k", "Embossed floral sole", "Patterned strap", ""],
  ["012", "Navy Weave", "Navy Blue", "mwk", "Woven-square pattern sole", "Wide ribbed strap", ""],
  ["013", "Olive Weave", "Olive Green", "mwk", "Basket-weave pattern sole", "Wide ribbed strap", ""],
  ["015", "Olive Hex", "Olive Green", "m", "Hexagon-print embossed sole", "Wide herringbone strap", "embossed"],
  ["016", "Maroon Hex", "Maroon", "m", "Hexagon-print embossed sole", "Wide hex-tab strap", "embossed"],
  ["017", "Olive Chevron", "Olive Green", "m", "Chevron-print embossed sole", "Wide herringbone strap", "embossed"],
  ["018", "Maroon Chevron", "Maroon", "m", "Chevron-print embossed sole", "Wide hex-tab strap", "embossed"],
  ["019", "Maroon Prism", "Maroon", "m", "Triangle-pattern sole with stripe print", "Wide hex-tab strap", "embossed"],
  ["020", "Olive Prism", "Olive Green", "m", "Triangle-pattern sole with stripe print", "Wide herringbone strap", "embossed"],
  ["021", "Blue Blossom", "Sky Blue", "w", "Printed floral embossed sole", "Wide ribbed strap", "embossed"],
];

for (const [code, name, colour, sizes, sole, strap, series] of PRODUCTS) {
  const dir = path.join("public", "catalogue", `DS-${code}`);
  mkdirSync(dir, { recursive: true });

  const info = path.join(dir, "info.json");
  if (!existsSync(info)) {
    const data = { name, colour, sizes: [...sizes].map((k) => SIZE[k]), sole, strap, series };
    writeFileSync(info, JSON.stringify(data, null, 2) + "\n");
  }

  // If your old photos are named differently, change this line.
  const oldPhoto = path.join("public", "img", `ds-${code}.jpg`);
  const newPhoto = path.join(dir, "1.jpg");
  if (existsSync(oldPhoto)) {
    if (!existsSync(newPhoto)) copyFileSync(oldPhoto, newPhoto);
  } else if (!existsSync(newPhoto)) {
    console.log(`DS-${code}: old photo not found, put a photo at ${newPhoto}`);
  }
}
console.log("Done. Folders are in public/catalogue");