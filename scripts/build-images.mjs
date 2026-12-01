// Turns the photographs in assets/images (and assets/images/outlets) into web-ready WebP,
// at two widths, and writes a manifest the site uses to decide photo vs. placeholder.
// Usage: npm run images     (drop new images in, run again, done)
import sharp from "sharp";
import { readdirSync, existsSync, mkdirSync, writeFileSync, statSync } from "node:fs";
import { join, parse } from "node:path";

const SRC = ["assets/images", "assets/images/outlets"];
const OUT = "public/img";
const WIDTHS = [1200, 2400];
mkdirSync(OUT, { recursive: true });

const manifest = {};
for (const dir of SRC) {
  if (!existsSync(dir)) continue;
  for (const file of readdirSync(dir)) {
    const p = join(dir, file);
    if (!statSync(p).isFile() || !/\.(png|jpe?g|webp|avif)$/i.test(file)) continue;
    const name = parse(file).name.toLowerCase();
    const img = sharp(p).rotate();
    const { width, height } = await img.metadata();
    for (const w of WIDTHS) {
      const target = Math.min(w, width);
      await sharp(p).rotate().resize({ width: target, withoutEnlargement: true })
        .webp({ quality: w > 1500 ? 74 : 78, effort: 5 })
        .toFile(join(OUT, `${name}-${w}.webp`));
    }
    manifest[name] = { w: width, h: height };
    process.stdout.write(".");
  }
}

// interim stills cut from the hero film
for (const file of existsSync(`${OUT}/stills`) ? readdirSync(`${OUT}/stills`) : []) {
  const name = `stills/${parse(file).name}`;
  const { width, height } = await sharp(join(OUT, "stills", file)).metadata();
  manifest[name] = { w: width, h: height, single: true };
}

writeFileSync("src/content/images.json", JSON.stringify(manifest, null, 0) + "\n");
console.log(`\nimages: ${Object.keys(manifest).length}`);
