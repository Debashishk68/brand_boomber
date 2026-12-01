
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
          Freelance marketplace · Preview
        </span>

        <h1>
          Great work happens when <em>great talent</em> connects.
        </h1>

        <p className="lead">
          Discover exceptional professionals, collaborate with ambitious
          businesses, and turn extraordinary ideas into reality.
        </p>

        <form
          className="search"
          role="search"
          onSubmit={handleSearch}
        >
          <input
            type="search"
            name="search"
            placeholder="Search by skill, service, project or freelancer"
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
          <a className="btn p" href="#talent">
            Find Talent →
          </a>

          <a className="btn" href="#cta">
            Start Freelancing
          </a>
        </div>
      </div>

      <aside className="panel" aria-label="Sample matches">
        <span className="demo">
          Sample matches · demo data
        </span>

        <img src="/logo.png" alt="BrandBoomer logo" />

        <div style={{ display: "grid", gap: 10 }}>
          <div className="live">
            <i>₹2,400/hr</i>
            <b>Brand identity sprint</b>
            <span>Open brief · 3 sample proposals</span>
          </div>

          <div className="live">
            <i>₹3,100/hr</i>
            <b>Next.js storefront build</b>
            <span>Open brief · 5 sample proposals</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
