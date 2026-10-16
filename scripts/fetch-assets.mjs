// Downloads the original Senetan Villas assets from the Zyro CDN into public/images.
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";

const BASE = "https://assets.zyrosite.com/1T93Idy8f76HUTZz/";
const OUT = path.join(process.cwd(), "public", "images");

// [source file, local name]
const FILES = [
  ["logo-senetan-Qvyp50cNbF3VkWnX.png", "logo.png"],
  ["7-orc327RpQrDoHhnD.JPG", "hero.jpg"],
  ["lkp52847-edit-5frDySjqJBjiel3j.jpg", "room-villa-pool.jpg"],
  ["lkp52979-edit-O9ldagF7SNooxRib.jpg", "room-family-villa.jpg"],
  ["lkp53126-edit-2qgYYBSxjDXLHaAk.jpg", "room-deluxe-pool.jpg"],
  ["lkp53175-edit-y0RoetyoBIMhad9I.jpg", "room-deluxe-garden.jpg"],
  ["lkp53239-edit-8XbB3L0r2o1q3VM3.jpg", "room-bungalow.jpg"],
  ["5-1-EhatytuQ8JmxGeOc.jpg", "villa-pool-1.jpg"],
  ["7-1-jdDlEl20ivWWzfCz.jpg", "villa-pool-2.jpg"],
  ["lkp53206-edit-Ol3uZHWu0bAJDqYP.jpeg", "villa-pool-3.jpg"],
  ["lkp52869-edit-vLI8zMYwclZV45P2.jpeg", "family-villa-1.jpg"],
  ["lkp52882-edit-UHvVfORs4gSuJZQg.jpeg", "family-villa-2.jpg"],
  ["lkp52911-edit-tJKpuhmLQqBTnk8h.jpeg", "family-villa-3.jpg"],
  ["lkp52945-edit-KI2egB3eQwl1jKox.jpeg", "family-villa-4.jpg"],
  ["lkp52952-edit-0k1JWDa94pJMNYfn.jpeg", "family-villa-5.jpg"],
  ["lkp52978-edit-yXVwhf6hpv9Vw7E0.jpeg", "family-villa-6.jpg"],
  ["lkp53081-edit-qZ181KBkwHWAMlBU.jpeg", "deluxe-pool-1.jpg"],
  ["lkp53109-edit-LTkC9GvQylZa7xuI.jpeg", "deluxe-pool-2.jpg"],
  ["lkp53159-edit-TIM9c99t1l4AplAj.jpeg", "deluxe-pool-3.jpg"],
  ["lkp53183-edit-NFXE7DsUBbWM3zwh.jpeg", "deluxe-garden-1.jpg"],
  ["lkp53195-edit-fORcPjQ4NLqcFUIu.jpeg", "deluxe-garden-2.jpg"],
  ["senetan_bungalow_15-d69Jt2t18ULlQiqa.jpg", "bungalow-1.jpg"],
  ["11-lbYtkdivjmbFYw2V.JPG", "pkg-honeymoon.jpg"],
  ["honeymoon-senetan-Of3o8lWsMTfonYnk.jpg", "pkg-yoga.jpg"],
  ["studiolxr_senetan_purification_tirtaempul_edits-30-wFWxeTH8VJd9he3M.jpg", "pkg-sunia.jpg"],
  ["honeymoon-senetan_1-EMMkI7XSp9Tc3Kfy.jpg", "yoga-1.jpg"],
  ["14-n8WxYM7q7iPmtj16.JPG", "honeymoon-1.jpg"],
  ["studiolxr_senetan_energyhealing_edits-22-C7Md1vSlSlng1Awl.jpg", "sunia-1.jpg"],
  ["studiolxr_senetan_purification_tirtaempul_edits-44-kTFK7x4NCwxY2pNo.jpg", "sunia-2.jpg"],
  ["studiolxr_senetan_purification_tirtaempul_edits-46-aYB2QoF86YfrQRQN.jpg", "sunia-3.jpg"],
  ["3-dptYlPt0FgD9D2hS.jpg", "gallery-1.jpg"],
  ["4-1-93Yh1hq3UOJDi96z.jpg", "gallery-2.jpg"],
  ["5-abuKwqR2549BU5fw.jpg", "gallery-3.jpg"],
  ["9-L01T5kuzkN0HV109.jpg", "gallery-4.jpg"],
];

await mkdir(OUT, { recursive: true });
let failed = 0;
for (const [src, name] of FILES) {
  const dest = path.join(OUT, name);
  try { await access(dest); console.log("skip", name); continue; } catch {}
  const res = await fetch(BASE + src, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) { console.error("FAIL", res.status, src); failed++; continue; }
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
  console.log("ok  ", name);
}
if (failed) process.exit(1);
