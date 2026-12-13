
export default function WhyChooseUs() {
  const comparisons = [
    {
      others: "Generic marketing plans",
      brandboomer: "Customized growth strategies",
    },
    {
      others: "Inconsistent brand presence",
      brandboomer: "Consistent brand building",
    },
    {
      others: "Limited creative execution",
      brandboomer: "High-quality content creation",
    },
    {
      others: "Disconnected digital services",
      brandboomer: "All-in-one digital solutions",
    },
    {
      others: "Unclear performance tracking",
      brandboomer: "Transparent progress reporting",
    },
  ];

  return (
    <section id="why">
      <div className="w">
        <div className="head">
          <div>
            <span className="eyebrow">Why BrandBoomer</span>

            <h2 className="rv" style={{ marginTop: 14 }}>
              Why choose us over others?
            </h2>
          </div>

          <p>
            We bring strategy, creativity, and technology together
            to help your business build a stronger digital presence
            and achieve meaningful growth.
          </p>
        </div>

        <div className="cmp rv">
          <div className="old">
            <h3>Others</h3>

            <ul>
              {comparisons.map((item, index) => (
                <li key={index}>{item.others}</li>
              ))}
            </ul>
          </div>

          <div className="new">
            <h3 style={{ color: "var(--brand)" }}>
              BrandBoomer
            </h3>

            <ul>
              {comparisons.map((item, index) => (
                <li key={index}>{item.brandboomer}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
