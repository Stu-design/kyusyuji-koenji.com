"use client";

import { useEffect } from "react";

const selector = [
  ".prologue > p",
  ".about-photo",
  ".about-content > *",
  ".section-heading > *",
  ".toriten-photo",
  ".dish-copy > *",
  ".text-dish > *",
  ".secondary-copy > *",
  ".deli > figure",
  ".space-copy > *",
  ".space-photo",
  ".info-copy > .eyebrow",
  ".info-copy > h2",
  ".info-copy > dl",
  ".access-map",
  ".exterior-photo",
  ".contact-main",
].join(",");

export default function ScrollReveal() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;

    const reveal = (element: Element) => {
      element.classList.add("is-revealed");
      observer.unobserve(element);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) reveal(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );

    const elements = document.querySelectorAll<HTMLElement>(
      selector + ", #prologue-title",
    );
    elements.forEach((element) => {
      // Keep content above a restored scroll position or anchor readable.
      if (element.getBoundingClientRect().bottom < 0) return;
      if (element.id === "prologue-title") {
        element.classList.add("verse-reveal");
      } else {
        const siblings = Array.from(element.parentElement!.children).filter(
          (e) => e.matches(selector),
        );
        element.style.setProperty(
          "--reveal-delay",
          `${Math.min(siblings.indexOf(element), 3) * 100}ms`,
        );
        element.classList.add("scroll-reveal");
      }
      observer.observe(element);
    });

    function onFocus(event: FocusEvent) {
      if (event.target instanceof Element) {
        const parent = event.target.closest(".scroll-reveal");
        if (parent) reveal(parent);
      }
    }
    function showAll() {
      observer.disconnect();
      elements.forEach((element) => {
        element.classList.remove(
          "scroll-reveal",
          "verse-reveal",
          "is-revealed",
        );
        element.style.removeProperty("--reveal-delay");
      });
    }

    document.addEventListener("focusin", onFocus);
    motion.addEventListener("change", showAll);
    return () => {
      document.removeEventListener("focusin", onFocus);
      motion.removeEventListener("change", showAll);
      showAll();
    };
  }, []);
  return null;
}
