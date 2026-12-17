import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const input = process.argv[2];
if (!input) {
  console.log("Use: npm run new -- DS-022");
  process.exit(1);
}
const folder = /^ds/i.test(input) ? input.toUpperCase() : `DS-${input.padStart(3, "0")}`;
const dir = path.join("public", "catalogue", folder);
if (existsSync(dir)) {
  console.log("Already exists:", dir);
  process.exit(1);
}
mkdirSync(dir, { recursive: true });
const info = `Name: Design name
Colour: Royal Blue
For: Men, Women, Kids
Sizes: Men 6 to 9, Women 5 to 8
Pattern: Embossed floral sole, slim flat strap
Material: EVA
Series:
Description: Write one or two lines about this slipper here.
`;
writeFileSync(path.join(dir, "info.txt"), info);
console.log(`Created ${dir}`);
console.log("Next: add 1.jpg to 5.jpg (1.jpg is the main photo), edit info.txt, and add the number to home.txt if it should show on the home page");