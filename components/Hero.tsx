
"use client";

import React from "react";

export default function Hero() {
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Redirect to the Talent section
    window.location.hash = "talent";
  };

  return (
    <div className="w hero">
      <div>
        <span className="eyebrow">
          Built Beyond Limits.
        </span>

        <h1>

          Your idea. <em>My code.</em> Our creation.
        </h1>

        <p className="lead">
          I build modern websites and powerful web applications.
          Turning your ideas into seamless digital experiences.
        </p>

        <form
          className="search"
          role="search"
          onSubmit={handleSearch}
        >
          <input
            type="search"
            name="search"
            placeholder="What can we build for you?"
            aria-label="Search"
          />

          <button type="submit">
            Search
          </button>
        </form>

        <div className="tags">
          <a href="#categories">UI/UX Design</a>
          <a href="#categories">Next.js</a>
          <a href="#categories">Branding</a>
          <a href="#categories">AI &amp; Automation</a>
        </div>

        <div className="cta-row">
          <a className="btn p" href="#services">
            Explore Services →
          </a>

          <a className="btn" href="#cta">
            Let's Work Together
          </a>
        </div>
      </div>

      <aside className="panel" aria-label="What we build">
        <span className="demo">
          What We Do · Our Expertise
        </span>

        <img src="/logo.png" alt="BrandBoomer logo" />

        <div style={{ display: "grid", gap: 10 }}>
          <div className="live">
            <i>01</i>
            <b>Web Development</b>
            <span>Modern websites & web applications</span>
          </div>

          <div className="live">
            <i>02</i>
            <b>AI & Automation</b>
            <span>Smart solutions for growing businesses</span>
          </div>

          <div className="live">
            <i>03</i>
            <b>Branding & Design</b>
            <span>Creative identities that stand out</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
