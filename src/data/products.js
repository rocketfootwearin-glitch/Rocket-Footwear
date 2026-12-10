import catalogue from "./catalogue.generated.json";

/* Products come from the folders in public/catalogue (read by vite-plugin-catalogue.js).
   To add a product, run:  npm run new -- DS-022
   then put its photos (1.jpg to 5.jpg) in that folder and edit its info.json.
   sizes:  m = men, w = women, k = kids
   series: "a" = acupressure, "e" = embossed, "" = none */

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

export const PRODUCTS = catalogue.map((c) => ({
  code: c.code,
  name: c.name,
  colour: c.colour,
  sizes: c.sizes,
  design: [c.sole, c.strap].filter(Boolean),
  series: c.series,
  description: c.description || "",
  images: c.images,
}));

export const FILTERS = [
  { id: "all", label: "All designs", test: () => true },
  { id: "m", label: "Gents", test: (x) => x.sizes.includes("m") },
  { id: "w", label: "Ladies", test: (x) => x.sizes.includes("w") },
  { id: "k", label: "Kids", test: (x) => x.sizes.includes("k") },
  { id: "a", label: "Acupressure", test: (x) => x.series === "a" },
  { id: "e", label: "Embossed series", test: (x) => x.series === "e" },
];

const BY_CODE = Object.fromEntries(PRODUCTS.map((x) => [x.code, x]));

/* Main (first) photo of a product */
export const productImage = (code) => BY_CODE[code]?.images?.[0] || `img/ds-${code}.jpg`;

/* All photos of a product, main photo first */
export const productImages = (code) => (BY_CODE[code]?.images?.length ? BY_CODE[code].images : [productImage(code)]);