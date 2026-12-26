import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Kicker from "./Kicker";
import Lines from "./Lines";
import { expertise } from "../data/site";
import { lineReveal, riseIn } from "../lib/animate";
import { useReducedMotion } from "../context/MotionContext";

export default function Expertise() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced || !rootRef.current) return undefined;
    const ctx = gsap.context(() => {
      lineReveal(rootRef.current, rootRef.current);
      riseIn(".skill-row", rootRef.current);
    }, rootRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      className="section expertise tone-dark"
      id="expertise"
      aria-labelledby="expertise-title"
      tabIndex={-1}
      ref={rootRef}
    >
      <p className="watermark" aria-hidden="true">
        03
      </p>
      <div className="shell">
        <Kicker index="03" label="Expertise" />
        <div className="section-head">
          <Lines id="expertise-title" lines={["Front end, WordPress,", "and design."]} />
          <p className="lede">The tools and disciplines I use across design, front-end development, and WordPress.</p>
        </div>
        <div className="skill-rows">
          {expertise.map((area) => (
            <article className="skill-row" key={area.index}>
              <p className="skill-num">{area.index}</p>
              <div>
                <h3>{area.title}</h3>
                <p className="skill-summary">{area.summary}</p>
              </div>
              <ul className="skill-pills">
                {area.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
