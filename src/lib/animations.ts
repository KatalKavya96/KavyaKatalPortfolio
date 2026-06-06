"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export function revealOnScroll(scope: Element | Document = document) {
  registerGsap();
  const items = gsap.utils.toArray<HTMLElement>(".reveal", scope);

  items.forEach((item) => {
    gsap.fromTo(
      item,
      { autoAlpha: 0, y: 34 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 84%"
        }
      }
    );
  });
}
