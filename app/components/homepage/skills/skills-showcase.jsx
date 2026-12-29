"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { skillCategories } from "@/utils/data/skills";
import { skillsImage } from "@/utils/skill-image";

function CornerWaves({ className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 280 220"
      fill="none"
      className={className}
    >
      {Array.from({ length: 12 }).map((_, index) => {
        const offset = index * 14;
        return (
          <path
            key={index}
            d={`M ${280 - offset * 0.4} -10 C ${210 - offset * 0.6} ${75 + offset * 0.3}, ${170 - offset * 0.3} ${150 + offset * 0.5}, ${290} ${230 - offset * 0.35}`}
            stroke="var(--skills-wave)"
            strokeWidth="1"
          />
        );
      })}
    </svg>
  );
}

function SkillBadge({ skill }) {
  const asset = skillsImage(skill.iconKey);
  const src = asset?.src || asset || "/skills/default.svg";

  if (skill.badge === "light-circle") {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--badge-light)] p-2">
        <Image
          src={src}
          alt={skill.name}
          width={32}
          height={32}
          className="h-8 w-8 object-contain"
        />
      </div>
    );
  }

  if (skill.badge === "dark-circle") {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--badge-dark)] p-2.5">
        <Image
          src={src}
          alt={skill.name}
          width={28}
          height={28}
          className="h-7 w-7 object-contain"
        />
      </div>
    );
  }

  if (skill.badge === "php-pill") {
    return (
      <div className="flex h-9 w-14 items-center justify-center rounded-full bg-[var(--badge-php)] px-2.5">
        <Image
          src={src}
          alt={skill.name}
          width={38}
          height={22}
          className="h-5 w-10 object-contain"
        />
      </div>
    );
  }

  if (skill.badge === "keras-square") {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--badge-keras)] p-2">
        <Image
          src={src}
          alt={skill.name}
          width={32}
          height={32}
          className="h-8 w-8 object-contain"
        />
      </div>
    );
  }

  if (skill.type === "custom-langchain") {
    return (
      <div className="flex h-12 w-16 items-center justify-center">
        <Image
          src={src}
          alt={skill.name}
          width={64}
          height={32}
          className="h-8 w-16 object-contain"
        />
      </div>
    );
  }

  return (
    <div className="flex h-12 w-12 items-center justify-center">
      <Image
        src={src}
        alt={skill.name}
        width={48}
        height={48}
        className="h-11 w-11 object-contain"
      />
    </div>
  );
}

export default function SkillsShowcase() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const tabRefs = useRef([]);

  const activeIndex = Math.max(
    0,
    skillCategories.findIndex((category) => category.id === activeId)
  );
  const activeCategory = skillCategories[activeIndex];

  const handleKeyDown = (event, index) => {
    const count = skillCategories.length;
    let nextIndex = null;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextCategory = skillCategories[nextIndex];
      setActiveId(nextCategory.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div
        className="relative overflow-hidden rounded-[28px] border border-[var(--skills-panel-border)] bg-[var(--skills-panel-bg)] px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12"
      >
        {/* Subtle decorative radial waves matching reference layout */}
        <CornerWaves className="pointer-events-none absolute -top-6 -right-8 h-52 w-64 opacity-80 sm:h-60 sm:w-72" />
        <CornerWaves className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-60 rotate-180 opacity-65 sm:h-56 sm:w-64" />

        {/* Centered Pill Category Tabs */}
        <div className="relative z-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Technology stack categories"
            className="inline-flex w-full max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-[var(--skills-tab-border)] bg-[var(--skills-tab-track)] p-1.5 sm:w-auto sm:rounded-full"
          >
            {skillCategories.map((category, index) => {
              const isActive = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`skills-tab-${category.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`skills-panel-${category.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveId(category.id)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  className="relative cursor-pointer rounded-full px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap transition-[transform,opacity] duration-200 active:scale-[0.98] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skills-tab-active)] sm:px-5 sm:py-2 sm:text-sm"
                  style={
                    isActive
                      ? {
                          backgroundColor: "var(--skills-tab-active)",
                          color: "var(--skills-tab-active-ink)",
                          boxShadow:
                            "0 0 0 2px var(--skills-tab-track), 0 0 0 3.5px var(--skills-tab-active), 0 0 18px var(--skills-tab-active-ring)",
                        }
                      : {
                          color: "var(--text-secondary)",
                        }
                  }
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Category Skill Tiles */}
        <div
          id={`skills-panel-${activeCategory.id}`}
          role="tabpanel"
          aria-labelledby={`skills-tab-${activeCategory.id}`}
          className="relative z-10 mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6"
        >
          {activeCategory.skills.map((skill) => (
            <div
              key={`${activeCategory.id}-${skill.name}`}
              className="group relative flex min-h-[148px] flex-col items-center justify-center gap-4 rounded-2xl border border-[var(--skills-tile-border)] bg-[var(--skills-tile-bg)] px-4 py-6 text-center transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:min-h-[164px]"
            >
              {/* Hover highlight layer animating only opacity */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl border border-[var(--skills-tab-active)] bg-[var(--skills-tile-hover)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:transition-none"
              />

              <div className="relative z-10 flex h-12 items-center justify-center">
                <SkillBadge skill={skill} />
              </div>

              <span className="relative z-10 text-sm font-semibold leading-snug text-[var(--text-primary)] sm:text-[15px]">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
