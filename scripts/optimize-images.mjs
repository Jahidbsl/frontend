// Run from the frontend folder: node scripts/optimize-images.mjs
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

sharp.cache(false);
const source = "public";
const backup = "images-original";
const mb = (bytes) => (bytes / 1024 / 1024).toFixed(2) + " MB";

for (const name of await fs.readdir(source, { recursive: true })) {
  const ext = path.extname(name).toLowerCase();
  if (![".jpg", ".jpeg", ".png"].includes(ext)) continue;

  const file = path.join(source, name);
  const input = await fs.readFile(file);
  if (input.length < 300 * 1024) continue;

  const image = sharp(input, { limitInputPixels: false }).rotate().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true });
  const output = ext === ".png"
    ? await image.png({ quality: 85, compressionLevel: 9 }).toBuffer()
    : await image.jpeg({ quality: 80, mozjpeg: true }).toBuffer();
  if (output.length >= input.length) continue;

  // keep the original safe before replacing it
  const copy = path.join(backup, name);
  await fs.mkdir(path.dirname(copy), { recursive: true });
  await fs.copyFile(file, copy, fs.constants.COPYFILE_EXCL).catch((e) => { if (e.code !== "EEXIST") throw e; });
  await fs.writeFile(file, output);
  console.log(`${name}: ${mb(input.length)} -> ${mb(output.length)}`);
}
console.log("Done");
