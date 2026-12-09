"use client";

import { useEffect } from "react";

/**
 * Scroll reveal for `[data-reveal]` elements (see docs/design/tideline/MOTION.md).
 * Mounted once in the root layout. Until this runs, `html` has no `reveal-ready`
 * class, so server-rendered content is fully visible without JavaScript.
 * Elements reveal once and are then unobserved. Reduced motion skips hiding entirely.
 */
export function RevealRoot() {
  useEffect(() => {
    const root = document.documentElement;
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    // Start just before an element enters the viewport, so it has finished fading in by the time
      // it is seen, even when scrolling fast.
    }, { threshold: 0, rootMargin: "0px 0px 15% 0px" });
    const watch = (scope: Document | Element) => scope.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)").forEach((element) => {
      // Anything already on screen at start shows straight away, so the first view never flashes.
      const box = element.getBoundingClientRect();
      if (!root.classList.contains("reveal-ready") && box.top < innerHeight && box.bottom > 0) element.classList.add("is-revealed");
      else observer.observe(element);
    });
    watch(document);
    root.classList.add("reveal-ready");
    // Client navigations add new sections; watch them as they arrive.
    const mutations = new MutationObserver((records) => {
      for (const record of records) record.addedNodes.forEach((node) => { if (node instanceof HTMLElement) { if (node.matches("[data-reveal]")) observer.observe(node); watch(node); } });
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => { observer.disconnect(); mutations.disconnect(); root.classList.remove("reveal-ready"); };
  }, []);
  return null;
}
