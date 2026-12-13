"use client";

import { useEffect, useState } from "react";

const LINKS = [
  ["Services", "#categories"],
  ["Clients", "#work"],
  ["Why Choose Us", "#why"],
  ["Contact", "#contact"],
] as const;

// wa.me expects digits only: no "+", spaces or dashes
const WHATSAPP_URL = `https://wa.me/916205937163?text=${encodeURIComponent(
  "Hi! I'm looking to grow my business and would like to explore how Brand Boomer can help."
)}`;

export default function Header() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("theme");
    } catch {}
    const initial =
      saved === "light" || saved === "dark"
        ? saved
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    document.documentElement.setAttribute("data-theme", initial);
    setTheme(initial);
  }, []);

  // Header shadow + highlight the section currently on screen
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      let current = "";
      let best = -Infinity;
      for (const [, href] of LINKS) {
        const top = document.querySelector(href)?.getBoundingClientRect().top;
        if (top !== undefined && top <= 120 && top > best) {
          best = top;
          current = href;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape or when the screen gets wide
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth > 860 && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  }

  return (
    <header className={`hdr ${scrolled || menuOpen ? "hdr-raised" : ""}`}>
      <div className="hdr-bar">
        <a className="hdr-brand" href="#top" onClick={() => setMenuOpen(false)}>
          <img src="/logo.png" alt="" width={36} height={36} />
          <span>
            Brand <span className="hdr-accent">Boomer</span>
          </span>
        </a>

        <nav
          id="main-nav"
          aria-label="Main"
          className={`hdr-nav ${menuOpen ? "open" : ""}`}
        >
          {LINKS.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="hdr-link"
              aria-current={active === href ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            className="hdr-cta"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            Chat now
          </a>
        </nav>

        <div className="hdr-actions">
          <button
            type="button"
            className="hdr-icon"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {theme === "dark" ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5" />
                </>
              ) : (
                <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
              )}
            </svg>
          </button>

          <button
            type="button"
            className="hdr-icon hdr-burger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={menuOpen ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}