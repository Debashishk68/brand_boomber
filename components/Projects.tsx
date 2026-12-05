
const projects = [
  {
    category: "Web Development",
    name: "BrandBoomer — Digital Agency",
    description:
      "A modern digital presence with a clean interface, engaging interactions, and responsive design.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    style: "c1",
  },
  {
    category: "E-Commerce",
    name: "Modern Commerce",
    description:
      "A seamless online shopping experience designed to turn visitors into customers.",
    tags: ["Next.js", "Node.js", "PostgreSQL"],
    style: "c2",
  },
  {
    category: "AI & SaaS",
    name: "Intelligent Workspace",
    description:
      "An AI-powered platform designed to automate workflows, simplify tasks, and improve productivity.",
    tags: ["Python", "FastAPI", "AI Integration"],
    style: "c3 wide",
  },
];

export default function Projects() {
  return (
    <section id="work">
      <div className="w">
        <div className="head">
          <div>
            <span className="eyebrow">Selected Projects</span>
            <h2 className="rv" style={{ marginTop: 14 }}>
              Ideas brought to life.
            </h2>
          </div>

          <p>
            A showcase of digital experiences, creative solutions,
            and technology built to make an impact.
          </p>
        </div>

        <div className="pr">
          {projects.map((project, index) => (
            <a
              className={`pc ${project.style} rv`}
              href="#cta"
              key={project.name}
            >
              <span className="demo">{project.category}</span>

              <h3>{project.name}</h3>

              <p>{project.description}</p>

              <div className="sk" style={{ marginTop: 12 }}>
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <span className="demo">
                Explore Project ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
