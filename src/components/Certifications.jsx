import { Media, T } from "./ui.jsx";
import "./Internships.css";
import "./Certifications.css";

function Card({ item, index }) {
  return (
    <article className="card certification-card" style={{ "--i": index }}>
      <div className="card__side">
        <Media src={item.media} alt={item.title} ph="Certification" />
      </div>
    </article>
  );
}

export default function Certifications({ data }) {
  return (
    <>
      <div className="blk">
        <T as="p" className="kick" v={data.kicker} ph="Kicker" />
        <T as="h2" v={data.title} ph="Headline with *italic* part" />
      </div>
      <div className="cards certifications__cards">
        {data.items.map((item, index) => (
          <Card key={item.key} item={item} index={index} />
        ))}
      </div>
    </>
  );
}
