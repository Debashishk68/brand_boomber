
const testimonials = [
  [
    "A seamless experience from the first conversation to the final delivery.",
    "Client Feedback",
    "Web Development",
  ],
  [
    "Creative thinking, clean execution, and attention to every detail.",
    "Client Feedback",
    "Branding & Design",
  ],
  [
    "They understood our vision and transformed it into something exceptional.",
    "Client Feedback",
    "Digital Solutions",
  ],
] as const;

export default function Testimonials() {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="w">
        <div className="head">
          <div>
            <span className="eyebrow">Client Experiences</span>
            <h2 className="rv" style={{ marginTop: 14 }}>
              Good work speaks. Great work lasts.
            </h2>
          </div>

          <p>
            Building meaningful partnerships through creativity,
            technology, and quality.
          </p>
        </div>

        <div className="ts">
          {testimonials.map((t, i) => (
            <blockquote className="rv" key={i}>
              <span className="star">★★★★★</span>
              “{t[0]}”
              <cite>
                <b>{t[1]}</b>
                {t[2]}
              </cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
