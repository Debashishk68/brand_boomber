
"use client";

import { useState } from "react";

const faqs = [
  [
    "What services does BrandBoomer offer?",
    "We offer web development, UI/UX design, branding, digital marketing, and AI-powered solutions."
  ],
  [
    "Can you build a website from scratch?",
    "Yes! We handle everything from planning and design to development, testing, and deployment."
  ],
  [
    "Do you develop custom web applications?",
    "Absolutely. We build tailored web applications based on your business requirements and goals."
  ],
  [
    "How much does a project cost?",
    "Pricing depends on the project's complexity, features, and requirements. Contact us for a custom quote."
  ],
  [
    "How long does it take to complete a project?",
    "Timelines depend on the scope and complexity of the project. We discuss estimated delivery dates before starting."
  ],
  [
    "Can you redesign an existing website?",
    "Yes! We can improve your existing website's design, performance, user experience, and functionality."
  ],
  [
    "Do you provide support after delivery?",
    "Yes. We can provide maintenance, updates, bug fixes, and ongoing technical support."
  ],
  [
    "How can I get started?",
    "Simply contact us through our website. Share your idea, and let's discuss how we can bring it to life."
  ]
] as const;

export default function FAQ() {
  const [opened, setOpened] = useState<number | null>(null);

  return (
    <section style={{ paddingTop: 0 }}>
      <div className="w faq">
        <div>
          <span className="eyebrow">FAQ</span>
          <h2 style={{ marginTop: 14 }}>
            Questions, answered.
          </h2>
        </div>

        <div>
          {faqs.map(([q, a], i) => (
            <details
              key={q}
              open={opened === i}
              onToggle={(e) => {
                if (e.currentTarget.open) setOpened(i);
              }}
            >
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  setOpened(opened === i ? null : i);
                }}
              >
                {q}
              </summary>

              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
