// @flow strict

import SkillsShowcase from "./skills-showcase";
import SoftSkills from "./soft-skills";
import HackerRankCard from "./hackerrank-card";

function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative z-50 my-12 scroll-mt-20 border-t border-[var(--border-muted)] lg:my-24"
    >
      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
        </div>
      </div>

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
