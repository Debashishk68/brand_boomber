export default function Marquee() {
  const words = [
    "IMAGINE",
    "CREATE",
    "DESIGN",
    "DEVELOP",
    "INNOVATE",
    "TRANSFORM",
    "DELIVER",
    "BUILD",
  ];

  return (
    <div className="mq" aria-hidden="true">
      <div>
        {[...words, ...words].map((word, i) => (
          <span key={i}>
            {word}
            {i !== words.length * 2 - 1 ? <b>•</b> : null}
          </span>
        ))}
      </div>
    </div>
  );
}