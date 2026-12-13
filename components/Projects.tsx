
const projects = [
  {
    category: "E-Commerce & Digital Platforms",
    name: "Digital Experiences",
    description:
      "Modern digital platforms built to improve online shopping, content discovery, and customer experiences.",
    tags: ["Web Development", "E-Commerce", "Responsive UI"],
    links: [
      { name: "OnlineEverything", url: "https://onlineverything.in" },
      { name: "Newz", url: "https://newz.net.au" },
    ],
    style: "c1",
  },
  {
    category: "Business & Automation",
    name: "Business Solutions",
    description:
      "Professional business websites and digital solutions designed to strengthen brand presence and streamline operations.",
    tags: ["Business Websites", "Automation", "Branding"],
    links: [
      {
        name: "Northwest Automation",
        url: "https://asplsoftware.com/northwest_automation",
      },
      {
        name: "The Brand Project",
        url: "https://thebrandproject.com.au",
      },
      {
        name: "Car-Bon",
        url: "https://car-bon.com.au",
      },
    ],
    style: "c2",
  },
  {
    category: "Hospitality & Accommodation",
    name: "Hospitality Websites",
    description:
      "Engaging hospitality and accommodation websites that showcase properties, improve visibility, and make it easier for guests to connect.",
    tags: ["Web Design", "Hospitality", "SEO"],
    links: [
      {
        name: "Ganesha Sadan Srisailam",
        url: "https://ganeshasadansrisalam.com/",
      },
      {
        name: "Panchjanyam Rest House",
        url: "https://panchjanyamresthouseguruvayur.com/",
      },
    ],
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
            A selection of digital experiences, business
            solutions, and websites created to make an impact.
          </p>
        </div>

        <div className="pr">
          {projects.map((project) => (
            <div
              className={`pc ${project.style} rv`}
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

              <div className="project-links">
                {project.links.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    aria-label={`Visit ${link.name} website`}
                  >
                    <span>{link.name}</span>
                    <span className="project-arrow">↗</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
