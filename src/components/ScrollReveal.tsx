import { useEffect, useRef, useMemo } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ScrollReveal.css";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: string;
  enableBlur?: boolean;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;
}

const ScrollReveal = ({
  children,
  enableBlur = true,
  baseOpacity = 0.1,
  baseRotation = 3,
  blurStrength = 4,
}: ScrollRevealProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const splitText = useMemo(() => {
    const text = typeof children === "string" ? children : "";
    return text.split(/([.!?]+)/).map((sentence, index) => (
      <span className="sentence" key={index}>
        {sentence}
      </span>
    ));
  }, [children]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { transformOrigin: "0% 50%", rotate: baseRotation },
        {
          rotate: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 2.5, 
          },
        }
      );

      const sentenceElements = el.querySelectorAll(".sentence");

      gsap.fromTo(
        sentenceElements,
        {
          opacity: baseOpacity,
          filter: enableBlur ? `blur(${blurStrength}px)` : "none",
        },
        {
          opacity: 1,
          filter: "blur(0px)",
          ease: "power2.out", 
          stagger: 0.25, 
          scrollTrigger: {
            trigger: el,
            start: "top bottom-=10%",
            end: "bottom top",
            scrub: 2.5, 
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [enableBlur, baseRotation, baseOpacity, blurStrength]);

  return (
    <h2 ref={containerRef} className="scroll-reveal">
      <p className="scroll-reveal-text">{splitText}</p>
    </h2>
  );
};

export default ScrollReveal;
