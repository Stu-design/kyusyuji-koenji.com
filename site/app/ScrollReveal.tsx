"use client";

import { useEffect } from "react";

const selector = [
  "#prologue-title",
  ".prologue > p",
  "main figure",
  ".about-content > *",
  ".section-heading > *",
  ".dish-copy > *",
  ".text-dish",
  ".text-dish > *",
  ".secondary-copy > *",
  ".space-copy > *",
  ".info-copy > .eyebrow",
  ".info-copy > h2",
  ".info dl > div",
].join(",");

export default function ScrollReveal() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;

    // Wait until the entrance clears the fixed phone link.
    const inset = Math.min(96, Math.round(window.innerHeight * 0.12));
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.classList.remove("is-pending");
        if (boundingClientRect.top > 0 && !target.matches(":focus-within")) {
          target.classList.add("is-revealed");
        }
      }
    }, { rootMargin: `0px 0px -${inset}px` });

    // Leave content at a restored scroll position or a direct link alone.
    const elements = document.querySelectorAll(selector);
    for (const element of elements) {
      if (element.getBoundingClientRect().top >= window.innerHeight) {
        element.classList.add("is-pending");
        observer.observe(element);
      }
    }
    function stop() {
      observer.disconnect();
      elements.forEach((element) => element.classList.remove("is-pending", "is-revealed"));
    }
    motion.addEventListener("change", stop);
    return () => {
      motion.removeEventListener("change", stop);
      stop();
    };
  }, []);
  return null;
}
