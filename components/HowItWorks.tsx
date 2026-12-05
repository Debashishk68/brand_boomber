
export default function HowItWorks() {
  return (
    <section
      id="how"
      style={{
        background: "var(--bg2)",
        borderBlock: "1px solid var(--bd)",
      }}
    >
      <div className="w">
        <div className="head">
          <div>
            <span className="eyebrow">How We Work</span>
            <h2 className="rv" style={{ marginTop: 14 }}>
              From vision to reality.
            </h2>
          </div>
        </div>

        <div className="steps rv" id="steps">
          <div>
            <b>01</b>
            <h3>Discover</h3>
            <p>
              We understand your ideas, goals, and project requirements.
            </p>
          </div>

          <div>
            <b>02</b>
            <h3>Create</h3>
            <p>
              We design, develop, and bring your vision to life.
            </p>
          </div>

          <div>
            <b>03</b>
            <h3>Deliver</h3>
            <p>
              We launch your project and provide ongoing support.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
