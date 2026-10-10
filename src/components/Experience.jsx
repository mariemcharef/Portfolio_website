import { useEffect, useState } from "react";
import { LogoCard, Media, T } from "./ui.jsx";
import { Waypoint } from "./Timeline.jsx";
import { Reveal } from "./Reveal.jsx";
import { useReveal } from "./useReveal.js";
import Globe from "./Globe.jsx";

const CIRC = 2 * Math.PI * 158;
const ARC = CIRC / 8;

function Steps({ steps }) {
  const { ref, active: seen } = useReveal(0.25);
  const [tick, setTick] = useState(0);
  const [hold, setHold] = useState(false);
  const n = steps.length;
  const current = tick % n;

  useEffect(() => {
    if (!seen || hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = setInterval(() => setTick((t) => t + 1), 4200);
    return () => clearInterval(id);
  }, [seen, hold]);

  const go = (i) => setTick((t) => t + ((i - (t % n) + n) % n));

  return (
    <div ref={ref} className="steps" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="dial">
        <svg viewBox="0 0 320 320" aria-hidden="true">
          <circle className="track" cx="160" cy="160" r="158" />
          <circle
            className="arc"
            cx="160"
            cy="160"
            r="158"
            strokeDasharray={`${ARC} ${CIRC}`}
            style={{ transform: `rotate(${-90 + tick * 90}deg)`, transformOrigin: "160px 160px" }}
          />
        </svg>
        {steps.map((s, i) => (
          <button key={i} type="button" aria-label={`Step ${i + 1}: ${s.title}`} aria-current={i === current ? "step" : undefined} onClick={() => go(i)}>
            {i + 1}
          </button>
        ))}
        <div className="mid">
          <span className="mid__title">{steps[current].title}</span>
          <span className="mid__step">Step {current + 1} of {n}</span>
        </div>
      </div>

      <div className="sl">
        {steps.map((s, i) => (
          <button key={s.title} type="button" className="sc" aria-current={i === current ? "step" : undefined} onClick={() => go(i)}>
            <span className="sh">
              <small>{String(i + 1).padStart(2, "0")}</small>
              <span className="sh__title">{s.title}</span>
            </span>
            <span className="sd">{s.text}</span>
            {s.log && (
              <span className="log">
                {s.log.map((line, k) => <span key={line} className="srow" style={{ "--k": k }}>{line}</span>)}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Experience({ job, platform }) {
  return (
    <section className="band dark job">
      <Waypoint>
        <Reveal><LogoCard data={job} /></Reveal>
      </Waypoint>

      <div className="moment">
        <Reveal><T as="h2" className="moment__title" v={job.moment} ph="Date" /></Reveal>
      </div>

      <div className="globe-wrap">
        <Globe />
        <Reveal><T as="h2" className="statement" v={job.statement} ph="Statement with *italic* part" /></Reveal>
      </div>

      <div className="blk wide platform">
        <Reveal>
          <p className="platform__head">
            <T as="span" className="kick" v={platform.kicker} ph="Kicker" />
            <T as="span" className="status live" v={platform.status} ph="Status" />
          </p>
        </Reveal>
        <Reveal delay={100}><Media className="frame" src={platform.video} ph="Product film" defer /></Reveal>
        <T as="p" className="mut small film-cap" v={platform.caption} ph="Caption under the film" />

        {platform.demoUrl && (
          <Reveal delay={140}>
            <a className="demo-link" href={platform.demoUrl} target="_blank" rel="noreferrer">
              View live demo <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
        )}

        <Reveal><T as="h2" v={platform.title} ph="Headline with *italic* part" /></Reveal>
        <Steps steps={platform.steps} />

        <Reveal>
          <div className="chips">{platform.chips.map((c) => <span key={c}>{c}</span>)}</div>
          <T as="p" className="mut small tech" v={platform.tech} ph="Tech stack" />
        </Reveal>

        <Reveal>
          <div className="dev">
            <span className="status ghost">{platform.dev.status}</span>
            <T as="h3" v={platform.dev.title} ph="What's next" />
            <T as="p" className="mut" v={platform.dev.text} ph="Short description" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
