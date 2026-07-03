import { PROJECTS } from "../content/projects";
import ProjectCard from "./ProjectCard";

export default function Work() {
  return (
    <section id="work" className="section">
      <div className="container">
        <div className="sec-head reveal" data-reveal>
          <span className="sec-num">02</span>
          <h2 className="sec-title">Selected Work</h2>
          <span className="sec-rule" />
          <span className="sec-count">
            {String(PROJECTS.length).padStart(2, "0")} projects
          </span>
        </div>

        <div className="work-grid">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} delayed={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
