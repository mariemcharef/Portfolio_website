import { Media, T } from "./ui.jsx";
import "./Projects.css";

export default function Projects({ data }) {
    return <section className="band">
        <div className="blk"><T as="p" className="kick" v={data.kicker} ph="Kicker" />
            <T as="h2" className="wide" v={data.title} ph="Headline. *Italic part.*" />
            <div className="pair">{data.items.map((project, i) =>
                <a key={i} className="proj" href={project.href || undefined} target="_blank" rel="noreferrer">
                    <Media src={project.media} /><T as="h3" v={project.title} ph="Project title" />
                    <T as="p" className="mut" v={project.text} ph="Short description" />
                </a>)}
            </div>
        </div>
    </section>;
}
