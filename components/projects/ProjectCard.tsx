
import { Project } from "./projects.data";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({
  project,
  index,
}: ProjectCardProps) {
  return (
    <article
      className={`pc c${(index % 3) + 1} ${
        project.wide ? "wide" : ""
      } rv`}
    >
      <div className="project-card-top">
        <span className="service-number">
          {String(project.id).padStart(2, "0")}
        </span>

        <span className="project-category">
          {project.category}
        </span>
      </div>

      <div className="project-card-content">
        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="sk">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="project-links">
          <a
            className="project-link"
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Visit Website</span>
            <span className="project-arrow">↗</span>
          </a>

          {project.code && (
            <a
              className="project-link"
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Source Code</span>
              <span className="project-arrow">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
