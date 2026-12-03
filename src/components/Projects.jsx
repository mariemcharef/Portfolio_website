import { Media, T } from "./ui.jsx";
import "./Projects.css";

export default function Projects({ data }) {
    if (data.items.length === 0) return null;

    return <section className="band">
        <div className="blk"><T as="p" className="kick" v={data.kicker} ph="Kicker" />
            <T as="h2" className="wide" v={data.title} ph="Headline. *Italic part.*" />
            <div className="pair">{data.items.map((project, i) => {
                const content = <>
                    <Media src={project.media} /><T as="h3" v={project.title} ph="Project title" />
                    <T as="p" className="mut" v={project.text} ph="Short description" />
                </>;

                return project.href
                    ? <a key={i} className="proj proj--link" href={project.href} target="_blank" rel="noreferrer">
                        {content}
                        <span className="proj__action">View project <span aria-hidden="true">↗</span></span>
                    </a>
                    : <article key={i} className="proj">{content}</article>;
            })}
            </div>
        </div>
    </section>;
}
