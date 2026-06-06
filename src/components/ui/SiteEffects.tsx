"use client";

import { useEffect } from "react";
import { revealOnScroll, registerGsap } from "@/lib/animations";
import gsap from "gsap";

export function SiteEffects() {
  useEffect(() => {
    registerGsap();
    revealOnScroll();

    const parallaxLayers = gsap.utils.toArray<HTMLElement>(".parallax-slow");
    if (parallaxLayers.length > 0) {
      gsap.to(parallaxLayers, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom bottom",
          scrub: 1
        }
      });
    }
  }, []);

  return null;
}
