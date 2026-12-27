// Turns the originals in media/ into responsive AVIF and WebP files plus blur placeholders.
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const widths = [480, 960, 1600, 2400];
const manifest = {};

for (const folder of await readdir("media", { withFileTypes: true })) {
  if (!folder.isDirectory()) continue;
  const out = path.join("public/generated", folder.name);
  await mkdir(out, { recursive: true });

  for (const file of (await readdir(path.join("media", folder.name))).sort()) {
    if (!/\.(jpe?g|png|webp|tiff?)$/i.test(file)) continue;
    const source = path.join("media", folder.name, file);
    const name = path.parse(file).name;
    // rotate() with no angle applies the camera's orientation tag.
    const upright = await sharp(source).rotate().toBuffer({ resolveWithObject: true });
    const { width, height } = upright.info;
    const sizes = [...new Set(widths.map((w) => Math.min(w, width)))];
    const modified = (await stat(source)).mtimeMs;

    for (const w of sizes) {
      for (const format of ["avif", "webp"]) {
        const target = path.join(out, `${name}-${w}.${format}`);
        const fresh = await stat(target).then((s) => s.mtimeMs > modified, () => false);
        if (!fresh) await sharp(upright.data).resize(w)[format]({ quality: format === "avif" ? 55 : 76 }).toFile(target);
      }
    }
    const blur = await sharp(upright.data).resize(16).webp({ quality: 40 }).toBuffer();
    manifest[`${folder.name}/${file}`] = {
      base: `/generated/${folder.name}/${name}`,
      width,
      height,
      sizes,
      blur: `data:image/webp;base64,${blur.toString("base64")}`,
    };
  }
}

await mkdir("src/generated", { recursive: true });
await writeFile("src/generated/images.json", JSON.stringify(manifest, null, 2));
console.log(`Prepared ${Object.keys(manifest).length} images`);
