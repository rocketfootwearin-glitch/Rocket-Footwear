/* Product data from the Rocket Footwear catalogue.
   To add a product: add a line below and put its photo in public/img/ds-XXX.jpg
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

const p = (code, name, colour, sizes, design, series = "") => ({
  code,
  name,
  colour,
  sizes: sizes.split(""),
  design: design.split("|"),
  series,
});

export const PRODUCTS = [
  p("001", "Classic Bloom", "Royal Blue", "mwk", "Embossed floral sole|Slim flat strap"),
  p("002", "Royal Comfort", "Royal Blue", "m", "Acupressure sole|Wide textured strap", "a"),
  p("003", "Ocean Dot", "Royal Blue", "w", "Acupressure sole|Slim flat strap", "a"),
  p("004", "Crimson Weave", "Red", "mwk", "Basket-weave pattern sole|Wide textured strap"),
  p("005", "Ruby Bloom", "Red", "mwk", "Embossed floral sole|Ribbed strap"),
  p("006", "Forest Trail", "Olive Green", "mwk", "Wave-pattern sole|Wide textured strap"),
  p("007", "Heritage Tan", "Caramel Brown", "mwk", "Geometric-pattern sole|Ribbed strap"),
  p("008", "Sandstone", "Tan", "k", "Embossed floral sole|Patterned strap"),
  p("009", "Midnight Grip", "Black", "mwk", "Raised dot-pattern sole|Woven-pattern strap"),
  p("010", "Meadow Bloom", "Moss Green", "w", "Floral and butterfly-embossed sole|Slim flat strap"),
  p("011", "Merlot Bloom", "Wine", "k", "Embossed floral sole|Patterned strap"),
  p("012", "Navy Weave", "Navy Blue", "mwk", "Woven-square pattern sole|Wide ribbed strap"),
  p("013", "Olive Weave", "Olive Green", "mwk", "Basket-weave pattern sole|Wide ribbed strap"),
  p("015", "Olive Hex", "Olive Green", "m", "Hexagon-print embossed sole|Wide herringbone strap", "e"),
  p("016", "Maroon Hex", "Maroon", "m", "Hexagon-print embossed sole|Wide hex-tab strap", "e"),
  p("017", "Olive Chevron", "Olive Green", "m", "Chevron-print embossed sole|Wide herringbone strap", "e"),
  p("018", "Maroon Chevron", "Maroon", "m", "Chevron-print embossed sole|Wide hex-tab strap", "e"),
  p("019", "Maroon Prism", "Maroon", "m", "Triangle-pattern sole with stripe print|Wide hex-tab strap", "e"),
  p("020", "Olive Prism", "Olive Green", "m", "Triangle-pattern sole with stripe print|Wide herringbone strap", "e"),
  p("021", "Blue Blossom", "Sky Blue", "w", "Printed floral embossed sole|Wide ribbed strap", "e"),
];

export const FILTERS = [
  { id: "all", label: "All designs", test: () => true },
  { id: "m", label: "Gents", test: (x) => x.sizes.includes("m") },
  { id: "w", label: "Ladies", test: (x) => x.sizes.includes("w") },
  { id: "k", label: "Kids", test: (x) => x.sizes.includes("k") },
  { id: "a", label: "Acupressure", test: (x) => x.series === "a" },
  { id: "e", label: "Embossed series", test: (x) => x.series === "e" },
];

export const productImage = (code) => `img/ds-${code}.jpg`;
