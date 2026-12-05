
const services = [
  {
    id: "01",
    name: "Web Development",
    description: "High-performance websites and scalable web applications built for growth.",
    tags: ["Next.js", "React", "Node.js"],
  },
  {
    id: "02",
    name: "UI/UX Design",
    description: "Beautiful, intuitive interfaces designed to create meaningful experiences.",
    tags: ["Figma", "Prototyping", "Design"],
  },
  {
    id: "03",
    name: "AI & Automation",
    description: "Intelligent AI-powered solutions that simplify workflows and save time.",
    tags: ["Python", "LLMs", "Automation"],
  },
  {
    id: "04",
    name: "Branding & Marketing",
    description: "Distinctive brand identities and digital strategies that make businesses stand out.",
    tags: ["Brand Identity", "SEO", "Digital Marketing"],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      style={{
        background: "var(--bg2)",
        borderBlock: "1px solid var(--bd)",
      }}
    >
      <div className="w">
        <div className="head">
          <div>
            <span className="eyebrow">What We Do</span>
            <h2 className="rv" style={{ marginTop: 14 }}>
              Everything you need to grow digitally.
            </h2>
          </div>

          <p>
            From creative ideas to powerful digital solutions,
            we bring everything together under one roof.
          </p>
        </div>

        <div className="tal">
          {services.map((service) => (
            <a
              className="t rv"
              href="#cta"
              key={service.id}
            >
              <div className="mono">{service.id}</div>

              <h3>{service.name}</h3>

              <p>{service.description}</p>

              <div className="sk">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <span className="demo">Explore Service ↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
