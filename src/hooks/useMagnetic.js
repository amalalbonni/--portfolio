import { useEffect } from "react";
import gsap from "gsap";

export function useMagnetic(ref, enabled = true, strength = 0.28) {
  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return undefined;

    const media = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference) and (min-width: 901px)",
    );

    const onMove = (event) => {
      if (!media.matches) return;
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - (rect.left + rect.width / 2)) * strength;
      const y = (event.clientY - (rect.top + rect.height / 2)) * strength;
      gsap.to(el, { x, y, duration: 0.35, ease: "power3.out", overwrite: "auto" });
    };

    const reset = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.45, ease: "power3.out", overwrite: "auto" });
    };

    const onChange = () => {
      if (!media.matches) gsap.set(el, { x: 0, y: 0 });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", reset);
    media.addEventListener("change", onChange);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", reset);
      media.removeEventListener("change", onChange);
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: "transform" });
    };
  }, [enabled, ref, strength]);
}
