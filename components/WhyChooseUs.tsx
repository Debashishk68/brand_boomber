
export default function WhyChooseUs() {
  return (
    <section id="why">
      <div className="w">
        <div className="head">
          <div>
            <span className="eyebrow">Why BrandBoomer</span>
            <h2 className="rv" style={{ marginTop: 14 }}>
              More than just development.
            </h2>
          </div>
          <p>
            We combine creativity, technology, and strategy
            to turn ambitious ideas into meaningful results.
          </p>
        </div>

        <div className="cmp rv">
          <div className="old">
            <h3>What you expect</h3>
            <ul>
              <li>Creative and modern solutions</li>
              <li>Quality without compromise</li>
              <li>Clear communication</li>
              <li>Reliable project delivery</li>
            </ul>
          </div>

          <div className="new">
            <h3 style={{ color: "var(--brand)" }}>
              What we deliver
            </h3>
            <ul>
              <li>Tailored digital experiences</li>
              <li>Modern and scalable technology</li>
              <li>Transparent collaboration</li>
              <li>End-to-end project support</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
