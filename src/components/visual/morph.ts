import type { MouseEvent } from "react";

/** Marks the clicked thumbnail so the browser can grow it into the project page's header. */
export function morph(event: MouseEvent<HTMLElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const image = event.currentTarget.querySelector<HTMLElement>("img, video");
  if (image) image.style.viewTransitionName = "hero";
}
