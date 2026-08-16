import React from 'react'
import projects from "../../data/projects.json";
import { ProjectCard } from './ProjectCard';
import styles from "./Project.module.css";
export const Projects = () => {
  return (<section id="projects" className={styles.container}>
    <h2 className={styles.title}>
        Projects
    </h2> 
    <div className={styles.projects}>
      <div className={styles.card}>{
        projects.map((p, id) => {
          return <ProjectCard key={id} p={p} />
        })
      }
      </div>
    </div>
    </section>
  )
}

