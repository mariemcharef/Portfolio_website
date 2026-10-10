import { T } from "./ui.jsx";
import { Reveal } from "./Reveal.jsx";

export default function Toolbox({ data }) {
  return (
    <section className="band tools">
      <div className="blk">
        <Reveal><T as="p" className="kick" v={data.kicker} ph="Kicker" /></Reveal>
        <Reveal delay={100}><T as="h2" v={data.title} ph="Headline with *italic* part" /></Reveal>

        <div className="tools__grid">
          {data.groups.map((group, i) => (
            <Reveal key={group.name} className="tools__group" delay={150 + i * 70}>
              <T as="p" className="tools__label" v={group.name} ph="Group" />
              <ul className="tools__list">
                {group.items.map((item,i) => (
                  <li key={i} className={group.accent ? "is-accent" : ""}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
