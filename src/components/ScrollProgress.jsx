import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "../context/MotionContext";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollProgress() {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced || !ref.current) return undefined;
    const tween = gsap.to(ref.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        start: 0,
        end: () => ScrollTrigger.maxScroll(window),
        scrub: 0.15,
      },
    });
    return () => tween.kill();
  }, [reduced]);

  if (reduced) return null;

  return <div className="scroll-progress" ref={ref} aria-hidden="true" />;
}
