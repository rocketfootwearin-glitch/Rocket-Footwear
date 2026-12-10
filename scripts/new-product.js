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
const info = { name: "Design name", colour: "Royal Blue", sizes: ["men", "women", "kids"], sole: "", strap: "", series: "" };
writeFileSync(path.join(dir, "info.json"), JSON.stringify(info, null, 2) + "\n");
console.log(`Created ${dir}`);
console.log("Next: add 1.jpg to 5.jpg (1.jpg is the main photo) and edit info.json");