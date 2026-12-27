// Makes the 1200x630 picture shown when a page is shared.
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { ImageResponse } from "next/og.js";
import sharp from "sharp";

const out = "public/generated/og";
await mkdir(out, { recursive: true });
const site = JSON.parse(await readFile("content/site.json", "utf8"));
const box = (style, children) => ({ type: "div", props: { style: { display: "flex", ...style }, children } });

async function card(name, title, side, photo) {
  const accent = side === "code" ? "#6cb8ff" : "#ff9d4d";
  const background = side === "code" ? "#0b1220" : "#100c0a";
  const layers = [];
  if (photo) {
    const jpg = await sharp(photo).rotate().resize(1200, 630, { fit: "cover" }).modulate({ brightness: 0.45 }).jpeg().toBuffer();
    layers.push({ type: "img", props: { src: `data:image/jpeg;base64,${jpg.toString("base64")}`, width: 1200, height: 630, style: { position: "absolute", left: 0, top: 0 } } });
  }
  layers.push(
    box({ flexDirection: "column", justifyContent: "flex-end", width: "100%", height: "100%", padding: 80 }, [
      box({ width: 120, height: 8, background: accent, marginBottom: 32 }),
      box({ fontSize: 76, color: "#f3ede4", lineHeight: 1.15 }, title),
      box({ fontSize: 34, color: accent, marginTop: 24 }, site.name),
    ]),
  );
  const image = new ImageResponse(box({ width: "100%", height: "100%", position: "relative", background }, layers), { width: 1200, height: 630 });
  const png = Buffer.from(await image.arrayBuffer());
  await writeFile(`${out}/${name}.jpg`, await sharp(png).jpeg({ quality: 82 }).toBuffer());
}

await card("home", "Photography, video and software", "visual");
await card("visual", "Photography and video", "visual");
await card("code", "Software development", "code");
await card("about", "About", "visual");
await card("contact", "Contact", "visual");

for (const [kind, folder] of [["visual", "content/visual"], ["code", "content/code"]]) {
  for (const file of (await readdir(folder)).filter((f) => f.endsWith(".json"))) {
    const slug = file.replace(/\.json$/, "");
    const data = JSON.parse(await readFile(`${folder}/${file}`, "utf8"));
    const photo = kind === "visual" ? `media/${slug}/${data.cover}` : undefined;
    await card(`${kind}-${slug}`, data.title ?? data.name, kind, photo);
  }
}
console.log("Prepared social previews");
