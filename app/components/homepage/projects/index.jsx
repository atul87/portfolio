"use client";

import { useState, useMemo } from 'react';
import { projectsData } from '@/utils/data/projects-data';
import ProjectCard from './project-card';

const CATEGORIES = ["All", "AI & ML", "Full-Stack", "Civic & PWA"];

function filterProject(project, category) {
  if (category === "All") return true;
  const tools = project.tools.map((t) => t.toLowerCase());
  const role = project.role.toLowerCase();
  const desc = project.description.toLowerCase();
  const name = project.name.toLowerCase();

  if (category === "AI & ML") {
    return (
      tools.some((t) =>
        [
          "machine learning",
          "scikit-learn",
          "xgboost",
          "shap",
          "time-series",
          "gemini ai",
          "nlp",
          "pandas",
          "numpy",
          "llm",
          "ai agent",
          "agentic ai",
          "computer vision",
          "style transfer",
        ].includes(t)
      ) ||
      role.includes("ml") ||
      role.includes("data science") ||
      role.includes("ai")
    );
  }
  if (category === "Full-Stack") {
    return (
      role.includes("full-stack") ||
      role.includes("frontend") ||
      tools.includes("react") ||
      tools.includes("flask") ||
      tools.includes("mongodb") ||
      tools.includes("socket.io")
    );
  }
  if (category === "Civic & PWA") {
    return (
      tools.includes("pwa") ||
      desc.includes("civic") ||
      desc.includes("delivery") ||
      name.includes("city") ||
      name.includes("flavour")
    );
  }
  return true;
}

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categoryCounts = useMemo(() => {
    return {
      "All": projectsData.length,
      "AI & ML": projectsData.filter((p) => filterProject(p, "AI & ML")).length,
      "Full-Stack": projectsData.filter((p) => filterProject(p, "Full-Stack")).length,
      "Civic & PWA": projectsData.filter((p) => filterProject(p, "Civic & PWA")).length,
    };
  }, []);

  const filteredProjects = useMemo(() => {
    return projectsData.filter((p) => filterProject(p, selectedCategory));
  }, [selectedCategory]);

  return (
    <section id='projects' data-ambient-section="projects" className="section-wash section-wash--projects relative z-40 my-16 lg:my-28 scroll-mt-20">
      <div className="sticky top-24 z-20 pt-1">
        <div className="flex items-center justify-start relative">
          <h2 className="bg-[var(--bg-elevated)] absolute left-0 w-fit text-white px-5 py-2 text-lg sm:text-xl rounded-md font-semibold tracking-wide border border-[var(--border-blue)] shadow-md shadow-[var(--bg-deep)]/60">
            PROJECTS
          </h2>
          <span className="w-full h-[1px] bg-gradient-to-r from-[var(--accent-violet)]/60 via-[var(--border-blue)] to-transparent"></span>
        </div>
      </div>

      <div className="relative z-10 pt-24">
        <div className="text-center max-w-2xl mx-auto mb-8 px-4">
          <p className="text-sm md:text-base text-gray-400">
            A curated showcase of autonomous AI agents, machine learning pipelines, and production full-stack systems.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus:outline-none ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-md shadow-pink-500/25 scale-[1.02]"
                  : "bg-[#11152c] text-gray-400 hover:text-white border border-[#232746] hover:border-violet-500/40"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  selectedCategory === cat
                    ? "bg-black/25 text-white"
                    : "bg-[var(--bg-elevated)] text-gray-400"
                }`}
              >
                {categoryCounts[cat] || 0}
              </span>
            </button>
          ))}
        </div>

        <div className="text-center text-xs text-gray-300 mb-8">
          Showing <strong className="text-white font-semibold">{filteredProjects.length}</strong> of {projectsData.length} projects
        </div>

        <div className="flex flex-col gap-6">
          {filteredProjects.map((project, index) => (
            <div
              id={`sticky-card-${index + 1}`}
              key={project.id || index}
              className="sticky-card w-full mx-auto max-w-2xl sticky"
              style={{
                top: `calc(8.5rem + ${index * 10}px)`,
                zIndex: index + 10,
              }}
            >
              <div className="box-border flex items-center justify-center rounded shadow-[0_0_30px_0_rgba(0,0,0,0.3)] transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-[0.5s]">
                <ProjectCard project={project} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
