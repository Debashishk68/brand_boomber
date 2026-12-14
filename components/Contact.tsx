"use client";

import { FormEvent } from "react";
import { toast } from "sonner";

// Country code + number, digits only (no "+" or spaces)
const WHATSAPP_NUMBER = "916205937163";

export default function Contact() {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const d = new FormData(e.currentTarget);
    const get = (key: string) => String(d.get(key) || "").trim();

    const name = get("name");
    const email = get("email");
    const phone = get("phone");
    const topic = get("topic");
    const message = get("msg");

    if (!name) {
      toast.error("Please enter your name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    // Spaces, dashes and brackets are allowed while typing
    if (!/^\+?\d{10,15}$/.test(phone.replace(/[\s()-]/g, ""))) {
      toast.error("Please enter a valid phone number.");
      return;
    }

    if (!topic) {
      toast.error("Please select a topic.");
      return;
    }

    // if (message.length < 10) {
    //   toast.error("Message must contain at least 10 characters.");
    //   return;
    // }

    const text = [
      "*New enquiry from the website*",
      "",
      `*Name:* ${name}`,
      `*Email:* ${email}`,
      `*Phone:* ${phone}`,
      `*Topic:* ${topic}`,
      "",
      "*Project details:*",
      message,
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

    const win = window.open(url, "_blank");

    if (win) {
      win.opener = null;
    } else {
      // Popup blocked: open in the same tab instead
      window.location.href = url;
    }

    // The form is not reset, so nothing is lost if the visitor doesn't press send
    toast.success("Opening WhatsApp. Press send there to deliver your message.");
  }

  return (
    <section>
      <div className="w ct">

        <div>
          <span className="eyebrow">GET IN TOUCH</span>

          <h2 className="rv" style={{ marginTop: 14 }}>
            Let&apos;s work
            <br />
            together.
          </h2>

          <p className="lead">
            Have a project in mind or looking for a developer
            to bring your ideas to life? I&apos;d love to hear from you.
            Let&apos;s discuss your next big idea.
          </p>

          <ul className="ch">
            <li>
              <span>Phone</span>
              <a href="tel:+916205937163">
                +91 62059 37163
              </a>
            </li>

            <li>
              <span>Instagram</span>
              <a href="https://www.instagram.com/brandboomer.in" target="_blank" rel="noopener noreferrer">
                @brandboomer.in ↗
              </a>
            </li>

            <li>
              <span>X</span>
              <a href="https://x.com/brand_boomer" target="_blank" rel="noopener noreferrer">
                @brand_boomer ↗
              </a>
            </li>

            <li>
              <span>LinkedIn</span>
              <a href="https://www.linkedin.com/company/brandboomer/" target="_blank" rel="noopener noreferrer">
                BrandBoomer ↗
              </a>
            </li>

            <li>
              <span>Email</span>
              <a href="mailto:hello@brandboomer.in">
                hello@brandboomer.in
              </a>
            </li>
          </ul>
        </div>

        <form className="fm rv" onSubmit={submit} id="contact" noValidate>
          <div className="two">
            <label>
              Your name *
              <input name="name" placeholder="Raghav Sharma" autoComplete="name" required />
            </label>

            <label>
              Email address *
              <input name="email" type="email" placeholder="deb@example.com" autoComplete="email" required />
            </label>
          </div>

          <div className="two">
            <label>
              Phone *
              <input name="phone" type="tel" placeholder="+91 XXXXX XXXXX" autoComplete="tel" required />
            </label>

            <label>
              What can I help you with? *
              <select name="topic" required>
                <option value="">Choose a topic</option>
                <option>Website Development</option>
                <option>Full Stack Development</option>
                <option>Frontend Development</option>
                <option>Backend Development</option>
                <option>AI / ML Development</option>
                <option>Freelance Project</option>
                <option>Collaboration</option>
                <option>Other</option>
              </select>
            </label>
          </div>

          <label>
            Tell me about your project 
            <textarea
              name="msg"
              placeholder="Share your idea, project requirements, timeline or anything you'd like to discuss..."
              // required
              minLength={0}
            />
          </label>

          <button className="btn p" type="submit" style={{ justifySelf: "start" }}>
            Send on WhatsApp →
          </button>

          <small>
            Your details will open in WhatsApp and will only be used to respond to your enquiry.
          </small>
        </form>

      </div>
    </section>
  );
}