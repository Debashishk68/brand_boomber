
const services = [
  [
    "Web Development",
    "Modern, responsive websites and web applications built around your business needs.",
  ],
  [
    "Social Media",
    "Build your brand presence, engage your audience, and reach more potential customers.",
  ],
  // [
  //   "Reboost SEO",
  //   "Improve your website's visibility and help more customers discover your business.",
  // ],
    [
    "Performance Marketing & Paid Ads",
    "Create targeted advertising campaigns, generate quality leads, and reach potential customers across digital platforms.",
  ],
  [
    "Branding & Creative Design",
    "Build a memorable brand identity with professional logos, creative visuals, marketing designs, and consistent brand communication.",
  ],
  [
    "Automation",
    "Automate repetitive tasks, streamline workflows, and save valuable time.",
  ],
  [
    "SEO & Organic Ranking",
    "Grow your search engine presence and attract relevant traffic without relying only on paid ads.",
  ],
] as const;

export default function Services() {
  return (
    <section id="categories">
      <div className="w">
        <div className="head">
          <div>
            <span className="eyebrow">Our Services</span>
            <h2 className="rv" style={{ marginTop: 14 }}>
              What can we do for your business?
            </h2>
          </div>

          <p>
            From building your digital presence to growing your reach,
            we provide solutions that help your business move forward.
          </p>
        </div>

        <div className="svc-grid">
          {services.map(([title, text], index) => (
            <a
              className="svc-card rv"
              href="#contact"
              key={title}
            >
              <span className="service-number">
                0{index + 1}
              </span>

              <h3>{title}</h3>

              <p>{text}</p>

              <span>Get started →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
