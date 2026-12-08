
"use client";

import { FormEvent } from "react";
import { toast } from "sonner";
import { useContact } from "@/hooks/useContact";
import { ContactInput } from "@/types/contact.types";

export default function Contact() {
  const {
    submitContact,
    loading,
    error:Error,
  } = useContact();

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const d = new FormData(form);

    const data: ContactInput = {
      name: String(d.get("name") || "").trim(),
      email: String(d.get("email") || "").trim(),
      phone: String(d.get("phone") || "").trim(),
      topic: String(d.get("topic") || "").trim(),
      message: String(d.get("msg") || "").trim(),
    };

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);

    if (!data.name) {
      toast.error("Please enter your name.");
      return;
    }

    if (!validEmail) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (!data.phone) {
      toast.error("Please enter your phone number.");
      return;
    }

    if (!/^\+?\d{10,15}$/.test(data.phone)) {
      toast.error("Please enter a valid phone number.");
      return;
    }

    if (!data.topic) {
      toast.error("Please select a topic.");
      return;
    }

    if (data.message.length < 10) {
      toast.error("Message must contain at least 10 characters.");
      return;
    }

    const toastId = toast.loading("Sending your message...");

    const submitted = await submitContact(data);
   

    if (submitted && !Error) {
      form.reset();

      toast.success("Message sent successfully! We'll contact you soon.", {
        id: toastId,
      });
    } else if (Error) {
      toast.error(Error || "Unable to send your message.", {
        id: toastId,
      });
    } else {
      toast.error("Something went wrong. Please try again.", {
        id: toastId,
      });
    }
  }

  return (
    <section id="contact">
      <div className="w ct">

        <div>
          <span className="eyebrow">GET IN TOUCH</span>

          <h2 className="rv" style={{ marginTop: 14 }}>
            Let's work
            <br />
            together.
          </h2>

          <p className="lead">
            Have a project in mind or looking for a developer
            to bring your ideas to life? I'd love to hear from you.
            Let's discuss your next big idea.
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
              <span>YouTube</span>
              <a href="https://youtube.com/@brandboomerin" target="_blank" rel="noopener noreferrer">
                @brandboomerin ↗
              </a>
            </li>
          </ul>
        </div>

        <form className="fm rv" onSubmit={submit} noValidate>
          <div className="two">
            <label>
              Your name *
              <input name="name" placeholder="John Doe" autoComplete="name" required />
            </label>

            <label>
              Email address *
              <input name="email" type="email" placeholder="john@example.com" autoComplete="email" required />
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
            Tell me about your project *
            <textarea
              name="msg"
              placeholder="Share your idea, project requirements, timeline or anything you'd like to discuss..."
              required
              minLength={10}
            />
          </label>

          <button
            className="btn p"
            type="submit"
            disabled={loading}
            style={{
              justifySelf: "start",
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? "Sending..." : "Send Message →"}
          </button>

          <small>
            Your information will only be used to respond to your enquiry.
          </small>
        </form>

      </div>
    </section>
  );
}
