// @flow strict

import { experiences } from "@/utils/data/experience";
import Image from "next/image";
import { BsPersonWorkspace } from "react-icons/bs";
import experience from '../../../assets/lottie/code.json';
import AnimationLottie from "../../helper/animation-lottie";
import GlowCard from "../../helper/glow-card";
import PressCoverageCard from "./press-coverage";

function Experience() {
  return (
    <div id="experience" className="relative z-50 border-t my-12 lg:my-24 border-[var(--border-muted)]">
      <Image
        src="/section.svg"
        alt=""
        aria-hidden="true"
        width={1572}
        height={795}
        sizes="100vw"
        className="absolute top-0 -z-10"
      />

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex  items-center">
          <span className="w-24 h-[2px] bg-[var(--bg-elevated)]"></span>
          <span className="bg-[var(--bg-elevated)] w-fit text-white p-2 px-5 text-xl rounded-md">
            Experience & Achievements
          </span>
          <span className="w-24 h-[2px] bg-[var(--bg-elevated)]"></span>
        </div>
      </div>

      <div className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          <div className="flex flex-col items-center justify-start gap-6 lg:gap-8 w-full">
            <div className="w-full max-w-md lg:max-w-lg flex justify-center">
              <AnimationLottie animationPath={experience} />
            </div>

            {/* National Media Coverage Feature (Hindustan Daily) */}
            <PressCoverageCard />
          </div>

          <div>
            <div className="flex flex-col gap-6">
              {
                experiences.map(experience => (
                  <GlowCard key={experience.id} identifier={`experience-${experience.id}`}>
                    <div className="p-3 relative">
                      <Image
                        src="/blur-23.svg"
                        alt=""
                        aria-hidden="true"
                        width={1080}
                        height={200}
                        sizes="(max-width: 1024px) 100vw, 540px"
                        loading="lazy"
                        className="absolute bottom-0 opacity-80"
                      />
                      <div className="flex justify-center">
                        <p className="text-xs sm:text-sm text-[var(--accent-primary)]">
                          {experience.duration}
                        </p>
                      </div>
                      <div className="flex items-center gap-x-8 px-3 py-5">
                        <div className="text-violet-500  transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 hover:scale-125">
                          <BsPersonWorkspace size={36} />
                        </div>
                        <div className="flex-1">
                          <p className="text-base sm:text-xl mb-1 font-semibold text-white uppercase tracking-wide">
                            {experience.title}
                          </p>
                          <p className="text-sm sm:text-base text-gray-300 font-medium">
                            {experience.company}
                          </p>
                          {Array.isArray(experience.bullets) && experience.bullets.length > 0 && (
                            <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-gray-400 list-disc pl-4 marker:text-[var(--accent-primary)]">
                              {experience.bullets.map((bullet, idx) => (
                                <li key={idx} className="leading-relaxed">
                                  {bullet}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  </GlowCard>
                ))
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
