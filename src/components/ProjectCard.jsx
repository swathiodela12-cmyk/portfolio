import { Github, ExternalLink } from "lucide-react";
import { useReveal } from "../hooks/useReveal.js";

export default function ProjectCard({ project, index }) {
  const [ref, visible] = useReveal();

  return (
    <div ref={ref} className={`project-card reveal ${visible ? "is-visible" : ""}`}>
      <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <div className="project-tags">
        {project.tags.map((tag) => (
          <span className="project-tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>

      <div className="project-links">
        {project.github ? (
          <a href={project.github} target="_blank" rel="noreferrer">
            <Github size={15} /> Code
          </a>
        ) : (
          <span className="disabled">
            <Github size={15} /> Code
          </span>
        )}
        {project.link ? (
          <a href={project.link} target="_blank" rel="noreferrer">
            <ExternalLink size={15} /> Live
          </a>
        ) : (
          <span className="disabled">
            <ExternalLink size={15} /> Live
          </span>
        )}
      </div>
    </div>
  );
}
