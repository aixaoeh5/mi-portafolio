import { useEffect, useRef, useMemo, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ScrollReveal.css";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  children: string;
  scrollContainerRef?: React.RefObject<HTMLElement>;
  enableBlur?: boolean;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;
  containerClassName?: string;
  textClassName?: string;
  rotationEnd?: string;      
  wordAnimationEnd?: string; 

  mobileMaxWidth?: number;      
  chunkSizeMobile?: number;      
  disableBlurOnMobile?: boolean; 
  onceOnMobile?: boolean;        
};

export default function ScrollReveal({
  children,
  scrollContainerRef,
  enableBlur = true,
  baseOpacity = 0.1,
  baseRotation = 3,
  blurStrength = 4,
  containerClassName = "",
  textClassName = "",
  rotationEnd = "+=400",
  wordAnimationEnd = "+=400",

  mobileMaxWidth = 768,
  chunkSizeMobile = 4,
  disableBlurOnMobile = true,
  onceOnMobile = true,
}: Props) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [isLowEnd, setIsLowEnd] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(max-width:${mobileMaxWidth}px)`);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);

    const dm = (navigator as any).deviceMemory;
    if (typeof dm === "number") setIsLowEnd(dm <= 3); 

    return () => mq.removeEventListener("change", update);
  }, [mobileMaxWidth]);

  const splitText = useMemo(() => {
    const text = typeof children === "string" ? children : "";
    if (!isMobile) {
      return text.split(/(\s+)/).map((word, index) => {
        if (/^\s+$/.test(word)) return word; 
        return (
          <span className="word" key={index}>
            {word}
          </span>
        );
      });
    } else {
      const tokens = text.trim().split(/\s+/);
      const chunks: string[] = [];
      for (let i = 0; i < tokens.length; i += chunkSizeMobile) {
        chunks.push(tokens.slice(i, i + chunkSizeMobile).join(" "));
      }
      return chunks.map((chunk, i) => (
        <span className="word" key={i}>
          {i < chunks.length - 1 ? `${chunk} ` : chunk}
        </span>
      ));
    }
  }, [children, isMobile, chunkSizeMobile]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scroller = scrollContainerRef?.current || window;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);
      const words = q<HTMLElement>(".word");

      const blurActive =
        enableBlur && !(disableBlurOnMobile && (isMobile || isLowEnd));
      const effectiveBlur = blurActive ? blurStrength : 0;


      gsap.set(words, {
        opacity: baseOpacity,
        filter: effectiveBlur ? `blur(${effectiveBlur}px)` : "none",
        willChange: "opacity, filter, transform",
        force3D: true,
      });


      gsap.fromTo(
        el,
        { transformOrigin: "0% 50%", rotate: baseRotation },
        {
          rotate: 0,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            scroller,
            start: "top 90%",
            end: rotationEnd,
            scrub: isMobile ? false : true,
            once: isMobile ? onceOnMobile : false,
          },
        }
      );

      gsap.to(words, {
        opacity: 1,
        filter: effectiveBlur ? "blur(0px)" : "none",
        stagger: isMobile ? 0.03 : 0.05,
        duration: isMobile ? 0.5 : 0.6,
        ease: isMobile ? "power1.out" : "none",
        scrollTrigger: {
          trigger: el,
          scroller,
          start: "top 90%",
          end: isMobile ? "top 70%" : wordAnimationEnd,
          scrub: isMobile ? false : true,
          once: isMobile ? onceOnMobile : false,
        },

        onComplete: () => {
          gsap.set(words, { clearProps: "willChange" });
        },
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
      window.addEventListener("load", () => ScrollTrigger.refresh(), {
        once: true,
      });
    }, containerRef);

    return () => ctx.revert();
  }, [
    scrollContainerRef,
    enableBlur,
    baseOpacity,
    baseRotation,
    rotationEnd,
    wordAnimationEnd,
    blurStrength,
    isMobile,
    isLowEnd,
    disableBlurOnMobile,
    onceOnMobile,
  ]);

  return (
    <h2 ref={containerRef} className={`scroll-reveal ${containerClassName}`}>
      <p className={`scroll-reveal-text ${textClassName}`}>{splitText}</p>
    </h2>
  );
}
