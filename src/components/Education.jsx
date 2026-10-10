import { useEffect, useState } from "react";
import { Bullets, LogoCard, Seal, T } from "./ui.jsx";
import { Waypoint } from "./Timeline.jsx";
import Network from "./Network.jsx";
import { Reveal } from "./Reveal.jsx";
import { useReveal } from "./useReveal.js";
import "./Education.css";

function CountUp({ value, active }) {
  const target = Number.parseInt(value, 10);
  const [display, setDisplay] = useState(() => {
    if (Number.isNaN(target)) return value;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return String(target);
    return "0";
  });

  useEffect(() => {
    if (!active || Number.isNaN(target)) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let frame = 0;
    const started = performance.now();
    const duration = 1200;
    const tick = (now) => {
      const progress = Math.min((now - started) / duration, 1);
      setDisplay(String(Math.floor(progress * target)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  return display;
}

function Stat({ value, of, text }) {
  const { ref, active } = useReveal();
  return (
    <div ref={ref} className={`edu-reveal stat-reveal ${active ? "is-visible" : ""}`}>
      <p className="stat"><b><CountUp value={value} active={active} /></b><i>{of}</i></p>
      <T as="p" className="mut small" v={text} ph="What the number means" />
    </div>
  );
}

export default function Education({ intro, bac, prepa, school, club }) {
  return (
    <section className="education_section">
      <section className="band">
        <Waypoint start>
          <Reveal>
            <T as="span" className="kick" v={intro.label} ph="Label" />
          </Reveal>
        </Waypoint>
        <div className="blk">
          <Reveal>
            <T as="p" className="kick" v={bac.kicker} ph="Kicker" />
          </Reveal>
          <Reveal delay={100}>
            <T as="h2" v={bac.title} ph="Headline with *italic* part" />
          </Reveal>
        </div>
        <Waypoint>
          <Reveal className="seal-reveal" delay={200}>
            <Seal {...bac.seal} />
          </Reveal>
        </Waypoint>
      </section>

      <section className="band dark fadeout">
        <Waypoint>
          <Reveal>
            <LogoCard data={prepa} className="education-logo" />
          </Reveal>
        </Waypoint>
        <div className="blk">
          <Reveal>
            <T as="h2" v={prepa.title} ph="Headline with *italic* part" />
          </Reveal>
          <Reveal delay={100}>
            <div className="formulas">
              {prepa.formulas.map((formula, i) => <T key={i} v={formula} ph="formula" />)}
            </div>
          </Reveal>
          <Reveal delay={180}>
            <Bullets items={prepa.bullets} />
          </Reveal>
          <Stat value={prepa.stat.value} of={prepa.stat.of} text={prepa.stat.text} />
        </div>
      </section>

      <section className="band">
        <Waypoint>
          <Reveal>
            <LogoCard data={school} className="education-logo" />
          </Reveal>
        </Waypoint>
        <div className="blk">
          <Reveal>
            <T as="h2" v={school.title} ph="Headline with *italic* part" />
          </Reveal>
          <Reveal delay={120}>
            <Bullets items={school.bullets} />
          </Reveal>
        </div>
      </section>

      <section className="band">
        <Waypoint>
          <Reveal>
            <LogoCard data={club} className="education-logo" />
          </Reveal>
        </Waypoint>
        <div className="blk club-block">
          <Reveal>
            <T as="h3" v={club.title} ph="Club headline" />
          </Reveal>
          <Reveal delay={120}>
            <Bullets items={club.bullets} />
          </Reveal>

          <Network people={school.people} />
          <Reveal delay={250}>
            <T as="p" className="graphcap" v={school.graphCaption} ph="Caption under the graph" />
          </Reveal>

          <Reveal delay={300}>
            <T as="p" className="grad" v={school.grad.title} ph="Graduation line" />
            <T as="p" className="mut" v={school.grad.text} ph="Degree description" />
          </Reveal>
        </div>
        <Waypoint>
          <Reveal className="seal-reveal" delay={200}>
            <Seal {...school.seal} />
          </Reveal>
        </Waypoint>
      </section>
    </section>
  );
}
