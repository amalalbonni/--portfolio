import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Kicker from "./Kicker";
import Lines from "./Lines";
import { about } from "../data/site";
import { lineReveal, riseIn } from "../lib/animate";
import { useReducedMotion } from "../context/MotionContext";

export default function About() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced || !rootRef.current) return undefined;
    const ctx = gsap.context(() => {
      lineReveal(rootRef.current, rootRef.current);
      riseIn(".about-copy > p, .facts > div", rootRef.current);
    }, rootRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section className="section about tone-light" id="about" aria-labelledby="about-title" tabIndex={-1} ref={rootRef}>
      <p className="watermark watermark-right" aria-hidden="true">
        02
      </p>
      <div className="shell">
        <Kicker index="02" label="About" />

        <Lines
          id="about-title"
          lines={["A communications engineer working in design and front-end development."]}
        />
        <div className="about-grid">
          <div className="about-copy">
            <p>{about.body}</p>
            <p className="pull">{about.pull}</p>
          </div>
          <dl className="facts">
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
