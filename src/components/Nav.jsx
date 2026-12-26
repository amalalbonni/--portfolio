import { useEffect, useRef, useState } from "react";
import { navItems, site } from "../data/site";

const sectionIds = ["top", "about", "expertise", "work", "approach", "contact"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        setActive(visible.target.id === "top" ? "" : visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.45] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 861px)");
    const onChange = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const menu = menuRef.current;
    const button = buttonRef.current;
    const links = [...menu.querySelectorAll("a[href]")];
    const first = links[0];
    first?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        button?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = [button, ...links].filter(Boolean);
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const closeAndFocusTarget = (event) => {
    setOpen(false);
    const id = event.currentTarget.getAttribute("href")?.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    window.setTimeout(() => {
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }, 0);
  };

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <a className="wordmark" href="#top" aria-label={`${site.name} - Back to top`}>
  <img
    src="/images/logo/amal-logo-horizontal-dark.png"
    alt={site.name}
    className="nav-logo"
  />
</a>
      <nav className="desktop-nav" aria-label="Primary">
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={item.href} aria-current={active === item.id ? "true" : undefined}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <button
        ref={buttonRef}
        className="nav-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="burger" aria-hidden="true">
          <i />
          <i />
        </span>
        {open ? "Close" : "Menu"}
      </button>
      <div
        id="site-menu"
        ref={menuRef}
        className={open ? "menu is-open" : "menu"}
        role="dialog"
        aria-modal={open || undefined}
        aria-hidden={!open}
        inert={!open}
        aria-label="Mobile"
      >
        <nav aria-label="Mobile">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={item.href} onClick={closeAndFocusTarget}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="menu-github" href={site.github} target="_blank" rel="noreferrer noopener">
          GitHub
        </a>
      </div>
    </header>
  );
}
