import { useEffect, useRef, useState } from "react";
import { Media, T } from "./ui.jsx";
import { subscribeScroll } from "./scrollScheduler.js";
import "./Hero.css";

const MAX_POINTER_SHIFT = 10;
const MAX_SCROLL_SHIFT = 12;
const SCROLL_FACTOR = -0.03;

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function usePhotoParallax(ref) {
  useEffect(() => {
    const photo = ref.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!photo || reduceMotion.matches) return undefined;

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const reset = () => {
      photo.style.setProperty("--parallax-x", "0px");
      photo.style.setProperty("--parallax-y", "0px");
    };

    const update = () => {
      frame = 0;
      if (reduceMotion.matches) return reset();

      const { top, height } = photo.getBoundingClientRect();
      const distanceFromCenter = top + height / 2 - window.innerHeight / 2;
      const scrollShift = clamp(distanceFromCenter * SCROLL_FACTOR, -MAX_SCROLL_SHIFT, MAX_SCROLL_SHIFT);

      photo.style.setProperty("--parallax-x", `${pointerX * MAX_POINTER_SHIFT}px`);
      photo.style.setProperty("--parallax-y", `${pointerY * MAX_POINTER_SHIFT + scrollShift}px`);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onPointerMove = (event) => {
      if (event.pointerType === "touch") return;
      const halfW = window.innerWidth / 2;
      const halfH = window.innerHeight / 2;
      pointerX = clamp((event.clientX - halfW) / halfW, -1, 1);
      pointerY = clamp((event.clientY - halfH) / halfH, -1, 1);
      schedule();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", schedule);
    const unsubscribe = subscribeScroll(schedule);
    reduceMotion.addEventListener("change", schedule);
    schedule();

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", schedule);
      unsubscribe();
      reduceMotion.removeEventListener("change", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref]);
}

export default function Hero({ data }) {
  const [muted, setMuted] = useState(true);
  const photoRef = useRef(null);
  usePhotoParallax(photoRef);

  return (
    <header className="hero">
      <div className="hero__inner">
        <div className="hero__content">
          <T as="p" className="hero__badge" v={data.badge} ph="Role · Company" />

          <h1 className="hero__title">
            <T v={data.first} ph="First" />
            <T as="em" className="hero__title-last" v={data.last} ph="Last" />
          </h1>

          <T as="p" className="hero__lead" v={data.tagline} ph="One-line tagline" />
          <T as="p" className="hero__sub" v={data.sub} ph="Short supporting line" />

          <div className="hero__actions">
            <a className="btn" href={data.cta.href || "#contact"}>
              <T v={data.cta.label} ph="Button" />
            </a>
            <a className="btn ghost" href={data.link.href || "#"} target="_blank" rel="noreferrer">
              <T v={data.link.label} ph="Link" /> ↗
            </a>
            <a className="btn ghost" href={data.resume.href || "#"} target="_blank" rel="noreferrer">
              <T v={data.resume.label} ph="Link" /> ↗
            </a>
          </div>
        </div>

        <div className="hero__photo" ref={photoRef}>
          <span className="hero__ring" aria-hidden="true" />
          <span className="hero__orbit" aria-hidden="true">
            <span className="hero__dot" />
          </span>
          <Media
            src={data.photo}
            ph="Photo"
            alt={`${data.first} ${data.last}`}
            eager
            muted={muted}
            onToggleMute={() => setMuted((m) => !m)}
          />
        </div>
      </div>
    </header>
  );
}
