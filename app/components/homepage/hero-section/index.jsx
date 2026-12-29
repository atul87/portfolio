// @flow strict

import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";
import Link from "next/link";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FaLaptopCode } from "react-icons/fa";
import { MdDownload } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";
import { SiGeeksforgeeks, SiHackerrank, SiLeetcode, SiResearchgate } from "react-icons/si";
import NeuralBackground from "./neural-background";
import Magnetic from "@/app/components/helper/magnetic";

const coderSkills = [
  'Python',
  'Machine Learning',
  'FastAPI',
  'React',
  'Next.js',
  'Generative AI',
  'Multi-Agent Systems',
  'RAG',
  'XGBoost',
  'SHAP',
  'Docker',
  'MongoDB',
];

function HeroSection() {
  return (
    <section
      id="hero"
      className="relative isolate w-full overflow-x-clip py-6 lg:py-14"
    >
      <NeuralBackground />
      <Image
        src="/hero.svg"
        alt="Hero"
        width={1572}
        height={795}
        sizes="100vw"
        className="pointer-events-none absolute inset-x-0 -top-24 z-0 mx-auto w-full max-w-[1920px] opacity-65"
        priority
      />

      <div className="site-container relative z-10 grid grid-cols-1 items-start lg:grid-cols-2 lg:gap-12 gap-y-8">
        <div className="order-1 lg:order-1 flex flex-col items-start justify-center p-2 pb-6 md:pb-10 lg:pt-10">
          <h1 className="text-3xl font-bold leading-10 text-white md:font-extrabold lg:text-[2.6rem] lg:leading-[3.5rem]">
            Hello, <br />
            I&apos;m <span className="text-pink-500">{personalData.name}</span>, an{" "}
            <span className="text-[var(--accent-primary)]">{personalData.designation}</span>.
          </h1>

          <div className="my-10 sm:my-12 flex flex-wrap items-center gap-1 sm:gap-4">
            <Link
              href={personalData.github}
              target='_blank'
              rel="noopener noreferrer"
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg transition-transform text-pink-500 hover:scale-125 duration-300 motion-reduce:transition-none"
              aria-label="GitHub Profile"
            >
              <BsGithub size={28} aria-hidden="true" />
            </Link>
            <Link
              href={personalData.linkedIn}
              target='_blank'
              rel="noopener noreferrer"
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg transition-transform text-pink-500 hover:scale-125 duration-300 motion-reduce:transition-none"
              aria-label="LinkedIn Profile"
            >
              <BsLinkedin size={28} aria-hidden="true" />
            </Link>
            <Link
              href={personalData.leetcode}
              target='_blank'
              rel="noopener noreferrer"
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg transition-transform text-pink-500 hover:scale-125 duration-300 motion-reduce:transition-none"
              aria-label="LeetCode Profile"
            >
              <SiLeetcode size={28} aria-hidden="true" />
            </Link>
            <Link
              href={personalData.geeksforgeeks}
              target='_blank'
              rel="noopener noreferrer"
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg transition-transform text-pink-500 hover:scale-125 duration-300 motion-reduce:transition-none"
              aria-label="GeeksforGeeks Profile"
            >
              <SiGeeksforgeeks size={28} aria-hidden="true" />
            </Link>
            <Link
              href={personalData.code360}
              target='_blank'
              rel="noopener noreferrer"
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg transition-transform text-pink-500 hover:scale-125 duration-300 motion-reduce:transition-none"
              aria-label="Naukri Code360 Profile"
            >
              <FaLaptopCode size={28} aria-hidden="true" />
            </Link>
            <Link
              href={personalData.hackerrank}
              target='_blank'
              rel="noopener noreferrer"
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg transition-transform text-pink-500 hover:scale-125 duration-300 motion-reduce:transition-none"
              aria-label="HackerRank Profile"
            >
              <SiHackerrank size={28} aria-hidden="true" />
            </Link>
            <Link
              href={personalData.researchGate}
              target='_blank'
              rel="noopener noreferrer"
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg transition-transform text-pink-500 hover:scale-125 duration-300 motion-reduce:transition-none"
              aria-label="ResearchGate Profile"
            >
              <SiResearchgate size={28} aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link href="#contact" className="group flex min-h-11 items-center gap-1 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 p-[1px] transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 hover:from-pink-500 hover:to-violet-600">
                <span className="flex h-full items-center gap-1 rounded-full bg-[var(--bg-canvas)] px-3 py-3 text-center text-xs font-medium uppercase tracking-wider text-white transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-200 ease-out group-hover:gap-3 md:px-8 md:py-4 md:text-sm md:font-semibold">
                  Contact me
                  <RiContactsFill size={16} />
                </span>
              </Link>
            </Magnetic>

            <Magnetic>
              <Link
                className="flex min-h-11 items-center gap-1 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-3 py-3 text-center text-xs font-medium uppercase tracking-wider text-white no-underline transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-200 ease-out hover:gap-3 hover:text-white hover:no-underline md:px-8 md:py-4 md:text-sm md:font-semibold"
                role="button"
                target="_blank"
                rel="noopener noreferrer"
                prefetch={false}
                download={personalData.resume ? "Atul_Verma_AI_ML_Resume.pdf" : undefined}
                href={personalData.resume || personalData.github}
              >
                <span>{personalData.resume ? "Get Resume" : "View GitHub"}</span>
                {personalData.resume ? <MdDownload size={16} /> : <BsGithub size={16} />}
              </Link>
            </Magnetic>
          </div>

        </div>
        <div className="order-2 lg:order-2 from-[var(--bg-canvas)] border-[var(--border-subtle)] relative rounded-lg border bg-gradient-to-r to-[var(--bg-surface)]">
          <div className="flex flex-row">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
            <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
          </div>
          <div className="px-4 lg:px-8 py-3 flex items-center justify-between border-b border-indigo-900 bg-[var(--bg-surface)]/60">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-medium text-gray-400">developer.ts</span>
            </div>
            <span className="text-[11px] font-mono text-[var(--accent-primary)]/80">TypeScript</span>
          </div>
          <div className="overflow-hidden border-t-[2px] border-indigo-900 px-4 lg:px-8 py-4 lg:py-8">
            <code className="font-mono text-xs md:text-sm lg:text-base">
              <div className="blink">
                <span className="mr-2 text-pink-500">const</span>
                <span className="mr-2 text-white">coder</span>
                <span className="mr-2 text-pink-500">=</span>
                <span className="text-gray-400">{'{'}</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">name:</span>
                <span className="text-gray-400">{`'`}</span>
                <span className="text-amber-300">{personalData.name}</span>
                <span className="text-gray-400">{`',`}</span>
              </div>
              <div className="ml-4 lg:ml-8 mr-2">
                <span className="text-white">skills:</span>
                <span className="text-gray-400">{` ['`}</span>
                {coderSkills.map((skill, index) => (
                  <span key={skill}>
                    <span className="text-amber-300">{skill}</span>
                    {index < coderSkills.length - 1 && (
                      <span className="text-gray-400">{`', '`}</span>
                    )}
                  </span>
                ))}
                <span className="text-gray-400">{`'],`}</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">hardWorker:</span>
                <span className="text-orange-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">quickLearner:</span>
                <span className="text-orange-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-white">problemSolver:</span>
                <span className="text-orange-400">true</span>
                <span className="text-gray-400">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-green-400">hireable:</span>
                <span className="text-orange-400">function</span>
                <span className="text-gray-400">{'() {'}</span>
              </div>
              <div>
                <span className="ml-8 lg:ml-16 mr-2 text-orange-400">return</span>
                <span className="text-gray-400">{`(`}</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-cyan-400">this.</span>
                <span className="mr-2 text-white">hardWorker</span>
                <span className="text-amber-300">&amp;&amp;</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-cyan-400">this.</span>
                <span className="mr-2 text-white">problemSolver</span>
                <span className="text-amber-300">&amp;&amp;</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-cyan-400">this.</span>
                <span className="mr-2 text-white">skills.length</span>
                <span className="mr-2 text-amber-300">&gt;=</span>
                <span className="text-orange-400">5</span>
              </div>
              <div><span className="ml-8 lg:ml-16 mr-2 text-gray-400">{`);`}</span></div>
              <div><span className="ml-4 lg:ml-8 text-gray-400">{`};`}</span></div>
              <div><span className="text-gray-400">{`};`}</span></div>
            </code>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
