import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Arrow from "./Arrow";
import Kicker from "./Kicker";
import Lines from "./Lines";
import { contact, externalProps, site } from "../data/site";
import { lineReveal, riseIn } from "../lib/animate";
import { useMagnetic } from "../hooks/useMagnetic";
import { useReducedMotion } from "../context/MotionContext";

function GithubIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.47-.28-5.06-1.24-5.06-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.04-1.14 3.04-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.78 1.15 3 0 4.28-2.59 5.22-5.07 5.5.4.35.75 1.02.75 2.06v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7A8.5 8.5 0 1 1 20.5 11.5Z" />
      <path d="M8.5 8.5c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.7c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .7.5.9 1.2 1.6 2.1 2.1.3.2.5.2.7 0l.7-.7c.2-.2.4-.2.7-.1l1.7.8c.3.1.4.3.4.5 0 .3-.1.9-.6 1.3-.5.5-1.2.7-2 .6-1.2-.2-2.6-.9-3.9-2.1-1.4-1.3-2.2-2.8-2.3-4-.1-.8.2-1.5.6-2Z" />
    </svg>
  );
}

export default function Contact() {
  const rootRef = useRef(null);
  const ctaRef = useRef(null);
  const reduced = useReducedMotion();

  useMagnetic(ctaRef);

  useLayoutEffect(() => {
    if (reduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      lineReveal(rootRef.current, rootRef.current);
      riseIn(".contact-grid > *", rootRef.current);
    }, rootRef);

    return () => ctx.revert();
  }, [reduced]);

  const email = "amalalbonni1@gmail.com";
  const whatsapp = "963933936684";
  const whatsappLabel = "+963933936684";

  return (
    <section
      className="section contact tone-light"
      id="contact"
      aria-labelledby="contact-title"
      tabIndex={-1}
      ref={rootRef}
    >
      <p className="watermark" aria-hidden="true">
        06
      </p>

      <div className="shell">
        <Kicker index="06" label="Contact" />
        <Lines id="contact-title" lines={contact.lines} />

        <div className="contact-grid">
          <p className="lede">{contact.support}</p>

          <div className="contact-actions">
            <a
              ref={ctaRef}
              className="contact-cta"
              href={site.github}
              {...externalProps}
            >
              <span>Let's Connect</span>
              <Arrow />
            </a>

            <dl className="channels">
              <div className="channel">
                <dt>GitHub</dt>
                <dd>
                  <a
                    className="text-link channel-link"
                    href={site.github}
                    {...externalProps}
                  >
                    <GithubIcon />
                    <span>{site.githubLabel}</span>
                  </a>
                </dd>
              </div>

              <div className="channel">
                <dt>Email</dt>
                <dd>
                  <a
                    className="text-link channel-link"
                    href={"mailto:" + email}
                  >
                    <EmailIcon />
                    <span>{email}</span>
                  </a>
                </dd>
              </div>

              <div className="channel">
                <dt>WhatsApp</dt>
                <dd>
                  <a
                    className="text-link channel-link"
                    href={"https://wa.me/" + whatsapp}
                    {...externalProps}
                  >
                    <WhatsAppIcon />
                    <span>{whatsappLabel}</span>
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}