import { useLayoutEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Smooth scroll (Lenis) + ScrollTrigger sync, similar in spirit to
 * https://github.com/Naresh-Khatri/3d-portfolio (GSAP + Lenis). We do not
 * reuse code from restricted-license portfolio templates.
 */
export function useLenisGsap() {
  useLayoutEffect(() => {
    const lenis = new Lenis({
      duration: 1.12,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    const ctx = gsap.context(() => {
      gsap.from(".gsap-tech-marquee", {
        scrollTrigger: {
          trigger: ".gsap-tech-marquee",
          start: "top 92%",
          once: true,
          toggleActions: "play none none none",
        },
        y: 48,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
      });

      gsap.fromTo(
        ".gsap-skills-headline",
        { y: 64, opacity: 0.2, filter: "blur(8px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          ease: "none",
          scrollTrigger: {
            trigger: "#skills",
            start: "top 88%",
            end: "top 42%",
            scrub: 1.05,
          },
        }
      );

      gsap.from(".gsap-featured-grid .gsap-tilt-target", {
        scrollTrigger: {
          trigger: "#projects",
          start: "top 82%",
          once: true,
          toggleActions: "play none none none",
        },
        y: 70,
        opacity: 0,
        rotateX: -8,
        transformOrigin: "center top",
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
      });
    });

    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
      lenis.destroy();
      gsap.ticker.remove(ticker);
    };
  }, []);
}
