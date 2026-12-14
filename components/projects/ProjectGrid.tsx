
import ProjectCard from "./ProjectCard";
import { projects } from "./projects.data";

export default function ProjectsGrid() {
  return (
    <section className="projects-section" id="projects">
      <div className="w">

        <div className="head rv">
          <div>
            <span className="eyebrow">
              OUR WORK
            </span>

            <h2>
              Projects we're proud of.
            </h2>
          </div>

          <p>
            Every project represents an idea transformed
            into a practical digital experience.
            Explore some of our selected work.
          </p>
        </div>

        <div className="pr">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

        <div className="projects-count rv">
          <span>
            SHOWING {String(projects.length).padStart(2, "0")} PROJECTS
          </span>

          <span>
            MORE PROJECTS COMING SOON
          </span>
        </div>

      </div>
    </section>
  );
}
