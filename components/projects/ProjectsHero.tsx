
export default function ProjectsHero() {
  return (
    <section className="projects-hero">
      <div className="w">
        <div className="projects-hero-content rv">
          <span className="eyebrow">
            OUR PORTFOLIO
          </span>

          <h1>
            Ideas into
            <br />
            <span>digital experiences.</span>
          </h1>

          <p className="projects-hero-lead">
            Explore a collection of websites, applications
            and digital experiences built to help businesses
            establish their online presence and grow.
          </p>

          <div className="projects-hero-actions">
            <a href="#projects" className="btn p">
              Explore Projects
              <span>↓</span>
            </a>

            <a href="/#contact" className="btn">
              Start a Project
              <span>↗</span>
            </a>
          </div>
        </div>

        <div className="projects-hero-bottom rv">
          <span>SELECTED WORK</span>
          <span>DESIGN · DEVELOPMENT · INNOVATION</span>
        </div>
      </div>
    </section>
  );
}
