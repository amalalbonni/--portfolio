import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Kicker from "./Kicker";
import Lines from "./Lines";
import Poster from "./Poster";
import { externalProps, projects } from "../data/site";
import { lineReveal } from "../lib/animate";
import { useReducedMotion } from "../context/MotionContext";

export default function Work() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced || !rootRef.current) return undefined;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        lineReveal(rootRef.current, rootRef.current);
        gsap.utils.toArray(".poster").forEach((poster) => {
          gsap.from(poster, {
            clipPath: "inset(8% 0% 8% 0%)",
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: { trigger: poster, start: "top 86%", once: true },
          });
        });
      });
      mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray(".poster-shift").forEach((shift) => {
          gsap.to(shift, {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: shift.closest(".poster"),
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, [reduced]);

  const featured = projects.filter((project) => project.id !== "wordpress");
  const study = projects.find((project) => project.id === "wordpress");

  return (
    <section className="section work tone-light" id="work" aria-labelledby="work-title" tabIndex={-1} ref={rootRef}>
      <p className="watermark watermark-right" aria-hidden="true">
        04
      </p>
      <div className="shell">
        <Kicker index="04" label="Selected Work" />
        <div className="section-head">
          <Lines id="work-title" lines={["E-learning, a sweets brand,", "and a WordPress study."]} />
          
        </div>
        <div className="project-list">
          {featured.map((project) => (
            <article className={`project project-split${project.id === "alhallaj" ? " is-flip" : ""}`} key={project.id}>
              <ProjectCopy project={project} />
              <Poster project={project} />
            </article>
          ))}
          <article className="project project-split project-wordpress">
           <ProjectCopy project={study} />
           <Poster project={study} />
          </article>
        </div>
      </div>
    </section>
  );
}

function ProjectCopy({ project, wide = false }) {
  return (
    <div className={wide ? "project-copy project-meta" : "project-copy"}>
      <div>
        
        <p className="project-kicker">
          <span>{project.index}</span>
          {project.category}
        </p>
        <h3>{project.name}</h3>
      </div>
      <p>
  {project.id === "wordpress" &&
  project.description.includes("UniMed Techniques") ? (
    <>
      {project.description.split("UniMed Techniques")[0]}
      <strong className="company-name">UniMed Techniques</strong>
      {project.description.split("UniMed Techniques")[1]}
    </>
  ) : (
    project.description
  )}
</p>
      <div className="project-aside">
        <ul className="tech">
          {project.technologies.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className={`project-links ${project.id === "wordpress" ? "wordpress-links" : ""}`}>
          <a className="text-link" href={project.live} {...externalProps}>
            {project.liveLabel}
          </a>
          {project.github && (
            <a className="text-link" href={project.github} {...externalProps}>
              GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
