"use client";

import { useEffect, useState } from "react";

const navItems = [
  { name: "Home", id: "home" },
  { name: "Tech Stack", id: "tech" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

export default function Header() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = navItems.map(item =>
      document.getElementById(item.id)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.6, // 60% visible → active
      }
    );

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  return (
    <header
      className="
        fixed top-0 left-0 w-full z-50
    bg-pinkLight/90 backdrop-blur-md
    px-4 sm:px-6 md:px-10
    py-3 sm:py-4
    flex items-center justify-between
    shadow-sm
      "
    >
      {/* Navigation */}
      <nav className="hidden md:flex gap-8 text-pinkDark font-medium">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`
              relative transition-colors
              ${
                activeSection === item.id
                  ? "text-pinkButton after:w-full"
                  : "after:w-0"
              }
              after:content-['']
              after:absolute after:left-0 after:-bottom-1
              after:h-[2px]
              after:bg-pinkButton
              after:transition-all after:duration-300
              hover:after:w-full
            `}
          >
            {item.name}
          </a>
        ))}
      </nav>

      {/* Connect Button */}
      <a
        href="https://www.linkedin.com/in/swizal/"
        target="_blank"
        rel="noopener noreferrer"
        className="
          bg-pinkButton text-white
          px-6 py-2 rounded-full
          transition-all duration-300
          hover:scale-105 hover:shadow-lg
          hover:shadow-pink-300
        "
      >
        Let’s Connect
      </a>
    </header>
  );
}
