import { useEffect, useRef, useState } from "react";
import { T } from "./ui.jsx";
import { Waypoint } from "./Timeline.jsx";
import { Reveal } from "./Reveal.jsx";
import "./Contact.css";

export default function Contact({ data }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  const contactRef = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    const section = contactRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const bounds = section.getBoundingClientRect();
      const offset = Math.max(-24, Math.min(24, (window.innerHeight * 0.5 - (bounds.top + bounds.height * 0.5)) * 0.03));
      section.style.setProperty("--contact-parallax", `${offset}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${data.email}`;
    }
  };

  return (
    <section ref={contactRef} className="contact" id="contact">
      <Waypoint end>
        <T as="span" className="kick" v={data.kicker} ph="Next chapter" />
      </Waypoint>

      <div className="contact__body">
        <Reveal><T as="h2" v={data.title} ph="Headline with *italic* part" /></Reveal>
        <Reveal delay={100}><T as="p" className="contact__lead" v={data.text} ph="One or two lines" /></Reveal>
        <Reveal delay={160}>
          <a className="contact__email" href={`mailto:${data.email}`}>{data.email}</a>
        </Reveal>

        <Reveal delay={220}>
          <div className="contact__actions">
            <button type="button" className="btn" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy email"}</button>
            {data.links.map((l) => (
              <a key={l.label} className="btn ghost" href={l.href} target="_blank" rel="noreferrer">{l.label}<span aria-hidden="true"> ↗</span></a>
            ))}
            <a className="btn ghost" href={`tel:${data.phone.replace(/[^+\d]/g, "")}`}>{data.phone}</a>
          </div>
        </Reveal>

        <Reveal delay={280}>
          <p className="contact__langs">
            {data.languages.map((l) => (
              <span key={l.name}><b>{l.name}</b> ({l.level})</span>
            ))}
          </p>
        </Reveal>
      </div>

      <footer className="contact__foot">
        <span>{data.copyright}</span>
        <span>{data.place}</span>
      </footer>
    </section>
  );
}
