import { useEffect, useRef } from "react";
import { Bullets, Logo, Media, T } from "./ui.jsx";
import { Waypoint } from "./Timeline.jsx";
import { Reveal } from "./Reveal.jsx";
import "./Internships.css";

const chipStyle = (h) => (h ? { "--logo-h": `${h}px` } : undefined);

function RobotArm({ caption }) {
  return (
    <div className="vis">
      <svg className="arm" viewBox="0 0 300 300" aria-hidden="true">
        <circle className="arm__ring" cx="150" cy="150" r="105" />
        <line className="arm__link" x1="150" y1="238" x2="150" y2="102" />
        <rect className="arm__base" x="128" y="233" width="44" height="12" rx="6" />
        <g className="arm__swing">
          <line className="arm__link" x1="150" y1="102" x2="182" y2="90" />
          <path className="arm__claw" d="M174 80 l14 6 M176 94 l14 -4" />
          <circle className="arm__joint" cx="150" cy="102" r="6" />
        </g>
        <circle className="arm__joint" cx="150" cy="160" r="6" />
        <circle className="arm__joint" cx="150" cy="238" r="7" />
      </svg>
      <p>{caption}</p>
    </div>
  );
}

function Card({ item, index }) {
  return (
    <article className={`card tone-${item.tone}`} style={{ "--i": index }}>
      <div className="card__text">
        <div className="meta">
          <span className="lc chip" style={chipStyle(item.logoH)}><Logo src={item.logo} /></span>
          <T as="span" className="meta__dates" v={item.meta} ph="Jul — Aug 2024 · Internship" />
        </div>
        <T as="h3" v={item.title} ph="Headline with *italic* part" />
        <Bullets items={item.bullets} />
        {item.note && <T as="p" className="card__note" v={item.note} ph="Note" />}
      </div>
      <div className="card__side">
        {item.visual === "robot" ? <RobotArm caption={item.visualCaption} /> : <Media src={item.media} ph="Project video" />}
        {item.stats && (
          <div className="stats-panel">
            {item.stats.map((s, i) => (
              <p key={i}>
                <b>{s.value}<i>%</i></b>
                <span>{s.text}</span>
              </p>
            ))}
          </div>
        )}
        {item.links && (
          <div className="card__links">
            {item.links.map((link, i) => (
              <a 
                key={i} 
                className="card__link" 
                href={link.href} 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <T as="span" v={link.label} ph="Link label" />
                <svg className="card__link-icon" viewBox="0 0 24 24" width="13" height="13" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Internships({ data }) {
  const cards = useRef(null);

  useEffect(() => {
    const els = [...cards.current.querySelectorAll(".card")];
    let frame = 0;
    const run = () => {
      frame = 0;
      els.forEach((el, i) => {
        const next = els[i + 1];
        if (!next) { el.style.setProperty("--cover", "0"); return; }
        const a = el.getBoundingClientRect();
        const b = next.getBoundingClientRect();
        const cover = Math.min(1, Math.max(0, (a.bottom - b.top) / a.height));
        el.style.setProperty("--cover", cover.toFixed(3));
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(run); };
    run();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="band interns">
      <div className="blk">
        <Reveal><T as="p" className="kick" v={data.kicker} ph="Kicker" /></Reveal>
        <Reveal delay={100}><T as="h2" v={data.title} ph="Headline with *italic* part" /></Reveal>
      </div>

      <Waypoint>
        <Reveal>
          <div className="row">
            {data.items.map((item) => (
              <figure key={item.key}>
                <span className="lc chip" style={chipStyle(item.logoH)}><Logo src={item.logo} /></span>
                <figcaption>{item.year}</figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </Waypoint>

      <div className="cards" ref={cards}>
        {data.items.map((item, i) => <Card key={item.key} item={item} index={i} />)}
      </div>
    </section>
  );
}
