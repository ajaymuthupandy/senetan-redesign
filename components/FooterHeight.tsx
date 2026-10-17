"use client";

import { useEffect } from "react";

/** Publishes the footer's height as --footer-h so the last section can fill the rest of the screen. */
export default function FooterHeight() {
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const root = document.documentElement;
    const ro = new ResizeObserver(() => root.style.setProperty("--footer-h", `${footer.offsetHeight}px`));
    ro.observe(footer);
    return () => ro.disconnect();
  }, []);
  return null;
}
