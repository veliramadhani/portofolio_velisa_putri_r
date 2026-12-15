"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "#home", id: "home", label: "home" },
  { href: "#about", id: "about", label: "about" },
  { href: "#portfolio", id: "portfolio", label: "portfolio" },
  { href: "#contact", id: "contact", label: "contact" },
  { href: "#docs", id: "docs", label: "docs by me" },
];

export default function FloatingNav() {
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateNavState = () => {
      const y = window.scrollY;
      setScrolled(y > 28);

      // Determine active section based on scroll position
      const docBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 60;
      if (docBottom) {
        setActiveId("contact");
        return;
      }

      const marker = y + window.innerHeight * 0.35;
      const orderedIds = ["home", "about", "portfolio", "docs", "contact"];
      let current = "home";

      for (const id of orderedIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + y;
        if (top <= marker) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateNavState();
    window.addEventListener("scroll", updateNavState, { passive: true });
    window.addEventListener("resize", updateNavState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateNavState);
      window.removeEventListener("resize", updateNavState);
    };
  }, []);

  return (
    <nav
      className={`nav${scrolled ? " nav-scrolled" : ""}`}
      aria-label="Primary navigation"
    >
      {NAV_ITEMS.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className={activeId === item.id ? "is-active" : undefined}
          onClick={() => setActiveId(item.id)}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
