import gsap from "gsap";

export function lineReveal(scope, trigger) {
  const lines = scope.querySelectorAll(".line-inner");
  if (!lines.length) return;
  gsap.from(lines, {
    yPercent: 112,
    duration: 0.95,
    stagger: 0.07,
    ease: "power3.out",
    scrollTrigger: trigger
      ? { trigger, start: "top 84%", once: true }
      : undefined,
  });
}

export function riseIn(targets, trigger, immediate = false) {
  const items = gsap.utils.toArray(targets);
  if (!items.length) return;
  gsap.from(items, {
    y: 22,
    duration: 0.85,
    stagger: 0.08,
    ease: "power3.out",
    scrollTrigger: immediate
      ? undefined
      : {
          trigger: trigger || items[0],
          start: "top 88%",
          once: true,
        },
  });
}
