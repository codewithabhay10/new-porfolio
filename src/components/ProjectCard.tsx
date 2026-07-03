import type { Project } from "../content/projects";

interface Props {
  project: Project;
  delayed?: boolean;
}

export default function ProjectCard({ project, delayed }: Props) {
  return (
    <article
      className={`proj reveal${delayed ? " reveal-d1" : ""}`}
      data-reveal
    >
      <div className="proj-media">
        {project.badge && <span className="proj-badge">{project.badge}</span>}
        <img src={project.image} alt={project.title} loading="lazy" />
      </div>
      <div className="proj-body">
        <div className="proj-meta">
          <span className="desig">
            {project.designator} · {project.subtitle}
          </span>
          <span>{project.dates}</span>
        </div>
        <h3 className="proj-title">{project.title}</h3>
        <p className="proj-desc">{project.summary}</p>
        <div className="chip-row">
          {project.tech.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        <div className="proj-links">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="proj-link"
            >
              Source ↗
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="proj-link proj-link--demo"
            >
              {project.demoLabel ?? "Live demo"} ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
