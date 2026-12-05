
"use client";

import { useEffect, useState } from "react";

export default function Header() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#top");

  const links = [
    ["Home", "#top"],
    // ["Explore Talent", "#talent"],
    ["Find Projects", "#work"],
    ["Categories", "#categories"],
    ["How It Works", "#how"],
    ["About Us", "#why"],
    ["Contact", "#contact"],
  ];

  // Theme initialization
  useEffect(() => {
    const saved = localStorage.getItem("theme");

    const initial =
      saved === "light" || saved === "dark"
        ? saved
        : window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

    document.documentElement.setAttribute("data-theme", initial);
    setTheme(initial);
  }, []);

  // Update active navigation when URL hash changes
  useEffect(() => {
    const updateActiveLink = () => {
      const hash = window.location.hash || "#top";

      if (links.some(([, href]) => href === hash)) {
        setActiveLink(hash);
      }
    };

    updateActiveLink();

    window.addEventListener("hashchange", updateActiveLink);

    return () => {
      window.removeEventListener("hashchange", updateActiveLink);
    };
  }, []);

  // Theme toggle
  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);

    setTheme(next);
  }

  // Navigation click
  function handleNavClick(href: string) {
    setActiveLink(href);
    setMenuOpen(false);
  }

  return (
    <header>
      <div className="w nav">

        {/* Brand Logo */}
        <a
          className="brand"
          href="#top"
          onClick={() => handleNavClick("#top")}
        >
          <img
            src="/logo.png"
            alt=""
            width="38"
            height="38"
          />

          <span>
            Brand{" "}
            <span style={{ color: "var(--brand)" }}>
              Boomer
            </span>
          </span>
        </a>

        {/* Navigation Links */}
        <nav
          className={`links ${menuOpen ? "open" : ""}`}
          id="links"
          aria-label="Main"
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={activeLink === href ? "on" : ""}
              aria-current={
                activeLink === href ? "location" : undefined
              }
              onClick={() => handleNavClick(href)}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Right Side Buttons */}
        <div className="right">
          {/* <a className="btn login" href="#cta">
            Login
          </a> */}

          {/* <a className="btn p" href="#cta">
            Join Platform
          </a> */}

          <button
            className="btn tt"
            onClick={toggleTheme}
            aria-label="Toggle dark and light theme"
            type="button"
          >
            ◐
          </button>

          <button
            className="btn tt burger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            type="button"
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
