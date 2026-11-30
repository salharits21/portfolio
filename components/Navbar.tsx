"use client";

import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "experience", "projects", "skills", "contact"];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 140 && rect.bottom >= 140;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="z-50 fixed top-5 left-1/2 -translate-x-1/2 w-auto max-w-[calc(100vw-1.5rem)] rounded-full bg-[#FFFDF8]/95 backdrop-blur-xl border-2 border-[#17140F] shadow-[4px_4px_0_#17140F] px-3 sm:px-4 py-2">
      <nav className="flex items-center gap-1 sm:gap-2">
        <span className="hidden sm:flex items-center justify-center w-7 h-7 rounded-full bg-[#FFD23F] border-2 border-[#17140F] mr-1 shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#17140F]" />
        </span>

        {navLinks.map((link) => {
          const isActive = activeSection === link.href.substring(1);
          return (
            <a
              key={link.name}
              href={link.href}
              className={`font-sans text-[11px] sm:text-sm font-semibold transition-all duration-200 px-2.5 sm:px-4 py-1.5 rounded-full border-2 ${
                isActive
                  ? "bg-[#C8F24E] border-[#17140F] text-[#17140F] shadow-[2px_2px_0_#17140F] -translate-y-0.5"
                  : "border-transparent text-[#5A5346] hover:text-[#17140F] hover:bg-[#FFD23F]/40"
              }`}
            >
              {link.name}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
