"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const SECTION_TONES = {
  hero: "hero",
  about: "hero",
  values: "hero",
  experience: "hero",
  skills: "skills",
  projects: "projects",
  research: "research",
  education: "research",
  gallery: "projects",
  blog: "hero",
  contact: "contact",
};

export default function AmbientBackground() {
  const pathname = usePathname();
  const [homeTone, setHomeTone] = useState("hero");

  useEffect(() => {
    if (pathname !== "/") {
      return undefined;
    }

    const targets = Array.from(
      document.querySelectorAll(
        "#hero, #skills, #projects, #research, #contact"
      )
    );
    if (!targets.length || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          setHomeTone(SECTION_TONES[id] || "hero");
        }
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const tone = pathname?.startsWith("/blog")
    ? "research"
    : pathname?.startsWith("/gallery")
      ? "projects"
      : homeTone;

  return (
    <div
      aria-hidden="true"
      className="ambient-bg"
      data-ambient-bg="true"
      data-ambient-tone={tone}
    >
      <div
        className={`ambient-bg__tone ambient-bg__tone--hero ${tone === "hero" || tone === "contact" ? "is-active" : ""}`}
      />
      <div
        className={`ambient-bg__tone ambient-bg__tone--skills ${tone === "skills" ? "is-active" : ""}`}
      />
      <div
        className={`ambient-bg__tone ambient-bg__tone--projects ${tone === "projects" ? "is-active" : ""}`}
      />
      <div
        className={`ambient-bg__tone ambient-bg__tone--research ${tone === "research" ? "is-active" : ""}`}
      />
      <div className="ambient-bg__grid" />
      <div className="ambient-bg__grain" />
    </div>
  );
}
