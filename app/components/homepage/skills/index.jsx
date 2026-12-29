// @flow strict

import SectionDivider from "@/app/components/layout/section-divider";
import SkillsShowcase from "./skills-showcase";
import SoftSkills from "./soft-skills";
import HackerRankCard from "./hackerrank-card";

function Skills() {
  return (
    <section
      id="skills"
      data-ambient-section="skills"
      aria-labelledby="skills-heading"
      className="relative z-40 my-16 scroll-mt-28 lg:my-28"
    >
      <SectionDivider tone="teal" />

      <div className="mx-auto mt-10 mb-8 max-w-3xl px-4 text-center sm:px-6 lg:mt-14 lg:mb-10">
        <h2
          id="skills-heading"
          className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem] lg:leading-tight"
          style={{ overflowWrap: "break-word", minWidth: 0 }}
        >
          Building Smarter Products with the Right Technology Stack
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-muted)] sm:text-base">
          Tools and technologies across front-end, back-end, databases, cloud, DevOps, AI/ML, and UI/UX design.
        </p>
      </div>

      <div className="w-full my-6 lg:my-10">
        <SkillsShowcase />
      </div>

      {/* HackerRank Achievements Feature */}
      <HackerRankCard />

      {/* Dedicated Soft Skills Section */}
      <SoftSkills />
    </section>
  );
}

export default Skills;
