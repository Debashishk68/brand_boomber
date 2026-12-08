
export default function CTA() {
  return (
    <section className="cta" id="cta">
      <div className="w">
        <div>
          <span className="eyebrow rv">HAVE A PROJECT IN MIND?</span>

          <h2 className="rv">
            Let's build something
            <br />
            <span>amazing together.</span>
          </h2>

          <p
            className="lead"
            style={{ margin: "22px 0 28px" }}
          >
            Have an idea, a project, or a business challenge?
            I'm always open to exciting opportunities.
            Let's connect and turn your vision into reality.
          </p>

          <div className="cta-row" style={{ margin: 0 }}>
            <a className="btn p" href="mailto:your-email@gmail.com">
              Let's Work Together ↗
            </a>

            <a className="btn" href="#projects">
              Explore My Work
            </a>
          </div>
        </div>

        <img src="/logo.png" alt="My portfolio logo" />
      </div>
    </section>
  );
}
