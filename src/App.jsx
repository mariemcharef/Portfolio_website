import { useLayoutEffect } from "react";
import base from "./content.js";
import "./index.css";
import Hero from "./components/Hero.jsx";
import Timeline from "./components/Timeline.jsx";
import Education from "./components/Education.jsx";
import Internships from "./components/Internships.jsx";
import Experience from "./components/Experience.jsx";
import Toolbox from "./components/Toolbox.jsx";
import Contact from "./components/Contact.jsx";
import Projects from "./components/Projects.jsx";
import Certifications from "./components/Certifications.jsx";
import "./components/Screens.css"; 

const C = { ...base };

function useEntrances() {
  useLayoutEffect(() => {
    const targets = [...document.querySelectorAll(".contact__body > *, .tools__group")];
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("sx--in"); observer.unobserve(e.target); }
    }), { threshold: 0.15 });
    targets.forEach((el, i) => { el.classList.add("sx"); el.style.setProperty("--sx-delay", `${(i % 3) * 90}ms`); observer.observe(el); });
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  useEntrances();
  return <>
    <Hero data={C.hero} />
    <Timeline>
      <Education intro={C.intro} bac={C.bac} prepa={C.prepa} school={C.school} club={C.club} />
      <Internships data={C.interns} />
      <Experience job={C.job} platform={C.platform} />
      <Toolbox data={C.toolbox} />
      <Projects data={C.extra} />
      <Certifications data={C.certifications} />
      <Contact data={C.contact} />
    </Timeline>
  </>;
}
