import { projects } from "../data/portfolioData.js";
import SectionHeading from "./SectionHeading.jsx";
import ProjectCard from "./ProjectCard.jsx";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="projects"
          title="Things I've built"
          lead="A mix of data science and full-stack projects — each one started as a small idea and became a working prototype."
        />

        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard project={project} index={i} key={project.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
