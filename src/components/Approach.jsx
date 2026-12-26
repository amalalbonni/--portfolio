import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Kicker from "./Kicker";
import Lines from "./Lines";
import { steps } from "../data/site";
import { lineReveal } from "../lib/animate";
import { useReducedMotion } from "../context/MotionContext";

gsap.registerPlugin(ScrollTrigger);

export default function Approach() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const active = steps[current];

  useLayoutEffect(() => {
    if (reduced || !rootRef.current) return undefined;
    const ctx = gsap.context(() => {
      lineReveal(rootRef.current, rootRef.current);
      gsap.utils.toArray(".step").forEach((step, index) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 58%",
          end: "bottom 42%",
          onToggle: (self) => {
            if (self.isActive) setCurrent(index);
          },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      className="section approach tone-dark"
      id="approach"
      aria-labelledby="approach-title"
      tabIndex={-1}
      ref={rootRef}
    >
      <div className="shell">
        <Kicker index="05" label="Approach" />
        <div className="section-head">
          <Lines id="approach-title" lines={["From the first question", "to the final detail."]} />
          
        </div>
        <div className="approach-layout">
          <div className="approach-stage" aria-hidden="true">
            <p className="stage-num" key={active.index}>
              {active.index}
            </p>
            <p className="stage-title" key={active.title}>
              {active.title}
            </p>
          </div>
          <ol className="steps">
            {steps.map((step, index) => (
              <li
                key={step.index}
                className={index === current ? "step is-current" : "step"}
                onMouseEnter={() => setCurrent(index)}
              >
                <p className="step-num">{step.index}</p>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
