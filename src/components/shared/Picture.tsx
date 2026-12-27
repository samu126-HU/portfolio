import type { CSSProperties } from "react";
import { asset } from "@/lib/asset";
import type { Img } from "@/lib/visual-types";

type Props = { img: Img; sizes: string; priority?: boolean; className?: string; style?: CSSProperties };

/** Responsive image with a blurred stand-in behind it while it loads. */
export function Picture({ img, sizes, priority, className, style }: Props) {
  const set = (format: string) => img.sizes.map((w) => `${asset(img.base)}-${w}.${format} ${w}w`).join(", ");
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={`${asset(img.base)}-${img.sizes.at(-1)}.webp`}
        alt={img.alt}
        width={img.width}
        height={img.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={className}
        style={{ backgroundImage: `url(${img.blur})`, backgroundSize: "cover", ...style }}
      />
    </picture>
  );
}
