"use client";

import { FaGithub, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { useRef } from "react";

const projects = [
  {
    title: "Attendance App",
    description: "Student attendance management system",
    tech: "Java",
    updated: "Apr 12, 2025",
    link: "https://github.com/Swizaljanice/Attendanceapp.git",
  },
  {
    title: "Task Manager",
    description: "Manage and track your tasks efficiently",
    tech: "Next.js",
    updated: "Mar 2, 2025",
    link: "https://github.com/Swizaljanice/task-manager.git",
  },
  {
    title: "Food Delivery",
    description: "Complete food delivery application",
    tech: "Node.js",
    updated: "Jan 19, 2025",
    link: "https://github.com/Swizaljanice/food-delivery.git",
  },
  {
    title: "Recyclick",
    description: "Smart waste management system",
    tech: "React.js",
    updated: "Feb 10, 2025",
    link: "https://github.com/Swizaljanice/Recyclick.git",
  },
  {
    title: "Expense Tracker",
    description: "Track and manage daily expenses",
    tech: "JavaScript",
    updated: "Dec 4, 2024",
    link: "https://github.com/Swizaljanice/expense-tracker.git",
  },
];

export default function ProjectsSection() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -350 : 350,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="projects"
      className="min-h-screen px-10 py-24 text-center"
    >
      
      <h2 className="text-4xl font-semibold text-pinkDark mb-2 animate-slideUp">
        My Projects
      </h2>
      <p className="text-lg mb-12 animate-slideUp delay-100">
        Explore some of the work I’ve done
      </p>

      <div className="flex justify-end gap-3 mb-6">
        <button
          onClick={() => scroll("left")}
          className="p-3 rounded-lg bg-pinkLight hover:bg-pinkButton/30 transition"
        >
          <FaArrowLeft />
        </button>
        <button
          onClick={() => scroll("right")}
          className="p-3 rounded-lg bg-pinkLight hover:bg-pinkButton/30 transition"
        >
          <FaArrowRight />
        </button>
      </div>

      <div
        ref={scrollRef}
        className="
          flex gap-8 overflow-x-hidden
          pb-4
        "
      >
        {projects.map((project, index) => (
          <div
            key={index}
            className="
              min-w-[340px]
              bg-pinkLight
              rounded-2xl
              p-6
              text-left
              shadow-md
              hover:shadow-xl
              transition-all duration-300
              hover:-translate-y-2
              animate-slideUp
            "
            style={{ animationDelay: `${index * 120}ms` }}
          >
            
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm bg-pinkButton/20 text-pinkDark px-3 py-1 rounded-full font-medium">
                {project.tech}
              </span>
              <span className="text-sm opacity-70">
                Updated {project.updated}
              </span>
            </div>

            
            <h3 className="text-xl font-semibold mb-2">
              {project.title}
            </h3>
            <p className="text-sm mb-6 opacity-90">
              {project.description}
            </p>

            
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center justify-center gap-2
                border border-pinkDark
                rounded-lg
                py-2
                hover:bg-pinkButton
                hover:text-white
                transition
              "
            >
              <FaGithub /> Code
            </a>
          </div>
        ))}
      </div>

     
      <div className="mt-14">
        <a
          href="https://github.com/Swizaljanice"
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex items-center gap-2
            border border-pinkDark
            px-6 py-3
            rounded-full
            hover:bg-pinkButton
            hover:text-white
            transition
          "
        >
          <FaGithub /> View All Projects on GitHub
        </a>
      </div>
    </section>
  );
}
