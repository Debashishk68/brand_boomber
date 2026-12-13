
"use client";

import React from "react";

export default function Hero() {
  // const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();

  //   // Redirect to the Talent section
  //   window.location.hash = "talent";
  // };

  const WHATSAPP_URL = `https://wa.me/916205937163?text=${encodeURIComponent(
    "Hi! I'm looking to grow my business and would like to explore how Brand Boomer can help."
  )}`;
  return (
    <div className="w hero">
      <div>
        <span className="eyebrow">
          Built Beyond Limits.
        </span>

        <h1>
          Your Next Chapter <em>Starts Here.</em>
        </h1>

        <p className="lead">
          A smarter digital presence. A stronger brand.
          More opportunities to grow.
        </p>

        {/* <form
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
        </form> */}

        {/* <div className="tags">
          <a href="#categories">UI/UX Design</a>
          <a href="#categories">Next.js</a>
          <a href="#categories">Branding</a>
          <a href="#categories">AI &amp; Automation</a>
        </div> */}

        <div className="cta-row">
          <a className="btn p" href="#contact">
            Let's Grow Your Business →
          </a>

          <a className="btn" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp →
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
            <b>Social Media Management & Content Creation</b>
            <span>Build your brand and engage your audience across social platforms.</span>
          </div>

          <div className="live">
            <i>02</i>
            <b>Web Development</b>
            <span>Modern websites and powerful web applications for your business.</span>
          </div>

          {/* <div className="live">
            <i>02</i>
            <b>SEO & Organic Ranking</b>
            <span>Improve search visibility and attract more organic traffic.</span>
          </div> */}
        </div>
      </aside>
    </div>
  );
}
