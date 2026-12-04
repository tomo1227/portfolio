"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

export function ScrollMotion() {
  const marker = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const root = marker.current?.parentElement;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const moon = root.querySelector(".home-moon");
      const moonImage = moon?.querySelector("img");
      const viewfinder = moon?.querySelector(".home-viewfinder");
      const interests = root.querySelector(".home-interests");
      if (moon && moonImage && viewfinder && interests) {
        root.classList.add("gsap-motion-ready");
        const sequence = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: interests,
            start: "top bottom",
            end: "center center",
            scrub: true,
          },
        });

        sequence.fromTo(moonImage,
          { scale: 1.4, clipPath: "inset(28% 24% round 12px)" },
          { scale: 1, clipPath: "inset(0% 0% round 0px)" },
          0,
        );
        sequence.fromTo(viewfinder,
          { scale: .8, opacity: .25 },
          { scale: 1, opacity: .8 },
          0,
        );
        sequence.to(root.querySelectorAll(".home-statement span"), {
          backgroundSize: "100% 0.35em",
          stagger: .13,
        }, .15);
      }

      if (root.classList.contains("site-page")) {
        gsap.fromTo(root,
          {
            "--scene-orbit-turn": "-40deg",
            "--scene-progress": () => ScrollTrigger.maxScroll(window) > 0 ? .2 : 1,
          },
          {
            "--scene-orbit-turn": "35deg",
            "--scene-progress": 1,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: 0,
              end: () => Math.max(1, ScrollTrigger.maxScroll(window)),
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      return () => root.classList.remove("gsap-motion-ready");
    }, root);

    const refresh = (event: Event) => {
      if (event.target instanceof HTMLImageElement) ScrollTrigger.refresh();
    };
    root.addEventListener("load", refresh, true);

    return () => {
      root.removeEventListener("load", refresh, true);
      media.revert();
    };
  }, { scope: marker });

  return <span ref={marker} hidden />;
}
