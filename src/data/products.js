import raw from "./catalogue.generated.json";

/* Everything here comes from the folders in public/catalogue (read by vite-plugin-catalogue.js).
   You never edit product details in code:
   - photos + details  ->  public/catalogue/DS-xxx/  (1.jpg to 5.jpg and info.txt)
   - home page list    ->  public/catalogue/home.txt
   - collection list   ->  public/catalogue/collection.txt  (optional, empty = show all) */

export const COLOURS = {
  "Royal Blue": "#2352A8",
  Red: "#D4272F",
  "Olive Green": "#3E5A2D",
  "Caramel Brown": "#B87438",
  Tan: "#D8A066",
  Black: "#1C1C1C",
  "Moss Green": "#7D9A5A",
  Wine: "#6B1A36",
  "Navy Blue": "#283068",
  Maroon: "#741F2A",
  "Sky Blue": "#4BA3DF",
  Pink: "#E78AAE",
  Grey: "#8A8F98",
  Brown: "#6B4423",
  Green: "#2E8B57",
  Blue: "#2F6FD0",
  Orange: "#F28C28",
  Yellow: "#F2C94C",
  Purple: "#6D3FA0",
  White: "#F4F4F4",
};

export const SIZE_LABELS = {
  m: "Men 6 to 9",
  w: "Women 5 to 8",
  k: "Kids 1, 3, 6, 8, 10, 11, 12, 13",
};

export const SIZE_GUIDE = [
  { label: "Men", sizes: [6, 7, 8, 9] },
  { label: "Women", sizes: [5, 6, 7, 8] },
  { label: "Kids", sizes: [1, 3, 6, 8, 10, 11, 12, 13] },
];

// works with both the new file format and the older plain list
const data = Array.isArray(raw) ? { products: raw, home: [], collection: [] } : raw;

const ALL = data.products.map((c) => ({
  code: c.code,
  name: c.name,
  colour: c.colour,
  sizes: c.sizes,
  sizeText: c.sizeText || "",
  pattern: c.pattern || [c.sole, c.strap].filter(Boolean).join(", "),
  material: c.material || "",
  care: c.care || "",
  description: c.description || "",
  series: c.series,
  images: c.images,
}));

const BY_CODE = Object.fromEntries(ALL.map((x) => [x.code, x]));
const pick = (codes) => codes.map((c) => BY_CODE[c]).filter(Boolean);

/* Collection page (and the range explorer / photo reel on Home): collection.txt, or every catalogue if that file is empty */
export const PRODUCTS = data.collection?.length ? pick(data.collection) : ALL;

/* Home page "Featured slippers": home.txt, or the first 8 catalogues if that file is empty */
export const HOME_PRODUCTS = data.home?.length ? pick(data.home) : PRODUCTS.slice(0, 8);

export const FILTERS = [
  { id: "all", label: "All designs", test: () => true },
  { id: "m", label: "Gents", test: (x) => x.sizes.includes("m") },
  { id: "w", label: "Ladies", test: (x) => x.sizes.includes("w") },
  { id: "k", label: "Kids", test: (x) => x.sizes.includes("k") },
  { id: "a", label: "Acupressure", test: (x) => x.series === "a" },
  { id: "e", label: "Embossed series", test: (x) => x.series === "e" },
];

/* Main (first) photo of a product */
export const productImage = (code) => BY_CODE[code]?.images?.[0] || "img/logo.png";

/* All photos of a product, main photo first */
export const productImages = (code) => (BY_CODE[code]?.images?.length ? BY_CODE[code].images : [productImage(code)]);