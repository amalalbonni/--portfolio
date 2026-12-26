import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Button from "./Button";
import Lines from "./Lines";
import { hero, site } from "../data/site";
import { lineReveal, riseIn } from "../lib/animate";
import { useReducedMotion } from "../context/MotionContext";

export default function Hero() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced || !rootRef.current) return;

    const root = rootRef.current;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        lineReveal(root);
        riseIn(
         root.querySelectorAll(
          ".hero-copy > *, .hero-foot > :not(.hero-experience)"
           ),
          null,
          true
        );
        /* Experience — Editorial reveal */
        

const experience = root.querySelector(".hero-experience");
const expLine = root.querySelector(".hero-exp-divider");
const expDate = root.querySelector(".hero-exp-period");
const expLabels = root.querySelectorAll(".hero-exp-label");

gsap.timeline({
  scrollTrigger: {
    trigger: experience,
    start: "top 85%",
    toggleActions: "play none none none",
  },
  defaults: {
    ease: "power3.out",
  },
})
.from(expLine, {
  scaleY: 0,
  transformOrigin: "top center",
  duration: 0.85,
})
.from(
  expDate,
  {
    y: 22,
    autoAlpha: 0,
    duration: 0.85,
  },
  "-=0.5"
)
.from(
  expLabels,
  {
    y: 8,
    autoAlpha: 0,
    duration: 0.7,
    stagger: 0.08,
  },
  "-=0.4"
);
        const mark = root.querySelector(".hero-mark");
        const portrait = mark.querySelector(".hero-portrait");
        const photo = mark.querySelector(".hero-photo");
        const title = mark.querySelector(".hero-mark-title");
        const words = mark.querySelectorAll(".hero-mark-title span");
        const corners = mark.querySelectorAll(".crop");

        /* 01 — Cinematic entrance */

        const intro = gsap.timeline({
          defaults: { ease: "power3.out" },
          delay: 0.15,
        });

        intro
          .from(mark, {
            clipPath: "inset(10% 8% 10% 8%)",
            duration: 1.15,
          }, 0)
          .from(portrait, {
            clipPath: "inset(0 0 0 100%)",
            autoAlpha: 0,
            duration: 1.2,
          }, 0.12)
          .from(photo, {
            scale: 1.18,
            duration: 1.6,
          }, 0.12)
          .from(words, {
            y: 30,
            autoAlpha: 0,
            stagger: 0.12,
            duration: 0.9,
          }, 0.2)
          .from(corners, {
            scale: 0.65,
            autoAlpha: 0,
            stagger: 0.06,
            duration: 0.7,
            transformOrigin: "center",
          }, 0.05);
      });

      /* 02 — Scroll parallax */

      mm.add(
        "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.to(".hero-mark", {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });

          gsap.to(".hero-photo", {
            yPercent: -5,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      );

      /* 03 — Mouse movement + hover */

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
        
          const mark = root.querySelector(".hero-mark");
          const photo = mark.querySelector(".hero-photo-motion");
          const hoverLayer = mark.querySelector(".hero-photo-hover");
          const title = mark.querySelector(".hero-mark-title");

          const moveX = gsap.quickTo(photo, "x", {
            duration: 0.8,
            ease: "power3.out",
          });

          const moveY = gsap.quickTo(photo, "y", {
            duration: 0.8,
            ease: "power3.out",
          });

          const onMove = (event) => {
            const rect = mark.getBoundingClientRect();

            const x =
              (event.clientX - rect.left) / rect.width - 0.5;

            const y =
              (event.clientY - rect.top) / rect.height - 0.5;

            moveX(x * 12);
            moveY(y * 10);
          };

          const onEnter = () => {
  gsap.to(hoverLayer, {
    scale: 1.06,
    duration: 0.7,
    ease: "power2.out",
    transformOrigin: "60% 45%",
  });

  gsap.to(title, {
    x: 5,
    duration: 0.6,
    ease: "power3.out",
  });
};

const onLeave = () => {
  moveX(0);
  moveY(0);

  gsap.to(hoverLayer, {
    scale: 1,
    duration: 0.8,
    ease: "power3.out",
  });

  gsap.to(title, {
    x: 0,
    duration: 0.6,
    ease: "power3.out",
  });
};
          mark.addEventListener("pointermove", onMove);
          mark.addEventListener("pointerenter", onEnter);
          mark.addEventListener("pointerleave", onLeave);

          return () => {
            mark.removeEventListener("pointermove", onMove);
            mark.removeEventListener("pointerenter", onEnter);
            mark.removeEventListener("pointerleave", onLeave);
          };
        }
      );

      return () => mm.revert();
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      className="hero tone-dark"
      id="top"
      aria-labelledby="hero-title"
      tabIndex={-1}
    >
      <p className="watermark" aria-hidden="true">
        01
      </p>

      <div className="shell hero-inner" ref={rootRef}>
        <div className="kicker-row">
          <p className="eyebrow">
            <span className="dot" aria-hidden="true" />
            {hero.label}
          </p>
          <p className="kicker-index">{site.name}</p>
        </div>

        <Lines as="h1" id="hero-title" lines={hero.lines} />

        <div className="hero-bottom">
          <div className="hero-copy">
  <p className="lede">{hero.support}</p>

  <div className="cta-row">
    <Button href="#work">
      Explore Selected Work
    </Button>

    <Button href="#contact" variant="ghost">
      Let's Connect
    </Button>
  </div>

 </div>

          <div className="hero-mark">
            <span className="crop tl" />
            <span className="crop tr" />
            <span className="crop bl" />
            <span className="crop br" />

            <div className="hero-portrait">
              <div className="hero-photo-motion">
                <div className="hero-photo-hover">
                  <img
                    src="/images/amalphoto.png"
                    alt="Amal Albonni"
                    className="hero-photo"
                  />
                </div>
              </div>
            </div>

            <div className="hero-mark-inner">
              <div className="hero-mark-top">
                <span>01</span>
               
              </div>

              <p className="hero-mark-title">
                <span>Design</span>
                <span>and</span>
                <span>build.</span>
              </p>

            
            <div className="hero-rule">
              <span className="rule-draw" />

              <span className="orbit" aria-hidden="true">
               <i />
              </span>
            </div>
              <ul className="hero-mark-list">
                <li>Front-end</li>
                <li>WordPress</li>
                <li>Design</li>
              </ul>
            </div>

           
          </div>
        </div>

       <div className="hero-foot">
  <div className="hero-experience">
    <div className="hero-exp-item">
      <p className="hero-exp-number">
        02<span>+</span>
      </p>
      <p className="hero-exp-label">
        Years of experience
      </p>
    </div>

    <span
      className="hero-exp-divider"
      aria-hidden="true"
    />

    <div className="hero-exp-item hero-exp-date">
      <p className="hero-exp-period">
        2024 — Present
      </p>
      <p className="hero-exp-label">
        The creative journey
      </p>
    </div>
  </div>

  <div className="hero-foot-bottom">
    <a className="scroll-cue" href="#about">
      <span className="scroll-line" aria-hidden="true">
        <span />
      </span>
      Scroll to explore
    </a>

    <p>Front end · WordPress · Design</p>
  </div>
</div>
      </div>
    </section>
  );
}