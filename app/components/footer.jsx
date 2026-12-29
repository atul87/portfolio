// @flow strict
import Link from 'next/link';
import { personalData } from '@/utils/data/personal-data';
import { FaLaptopCode } from "react-icons/fa";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { SiGeeksforgeeks, SiHackerrank, SiLeetcode, SiResearchgate } from "react-icons/si";

function Footer() {
  return (
    <footer className="relative z-10 border-t bg-[var(--bg-deep)]/90 border-[var(--border-blue)]/70 text-white pb-36 sm:pb-20 lg:pb-0 backdrop-blur-md">
      <div className="mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] py-8 lg:py-10">
        <div className="flex justify-center -z-40">
          <div className="absolute top-0 h-[1px] w-2/3 bg-gradient-to-r from-transparent via-[var(--accent-primary)]/50 to-transparent"></div>
        </div>
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 sm:pr-24 lg:pr-28">
          <div className="text-center lg:text-left shrink-0">
            <p className="text-sm text-gray-200">
              © Portfolio by <Link target="_blank" rel="noopener noreferrer" href={personalData.linkedIn} className="text-[var(--accent-primary)] underline underline-offset-4 hover:text-white">{personalData.name}</Link>
            </p>
            <p className="mt-1 font-mono text-xs text-gray-300 lg:whitespace-nowrap">
              Final-Year B.Tech CSE | Expected Graduation: 2027
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 text-xs xl:gap-x-4 xl:text-sm">
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href={personalData.github}
              className="flex items-center gap-2 uppercase hover:text-[var(--accent-primary)] transition-colors"
              aria-label="GitHub Profile"
            >
              <BsGithub />
              <span>GitHub</span>
            </Link>
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href={personalData.linkedIn}
              className="flex items-center gap-2 uppercase hover:text-[var(--accent-primary)] transition-colors"
              aria-label="LinkedIn Profile"
            >
              <BsLinkedin />
              <span>LinkedIn</span>
            </Link>
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href={personalData.leetcode}
              className="flex items-center gap-2 uppercase hover:text-[var(--accent-primary)] transition-colors"
              aria-label="LeetCode Profile"
            >
              <SiLeetcode aria-hidden="true" />
              <span>LeetCode</span>
            </Link>
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href={personalData.geeksforgeeks}
              className="flex items-center gap-2 uppercase hover:text-[var(--accent-primary)] transition-colors"
              aria-label="GeeksforGeeks Profile"
            >
              <SiGeeksforgeeks aria-hidden="true" />
              <span>GFG</span>
            </Link>
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href={personalData.code360}
              className="flex items-center gap-2 uppercase hover:text-[var(--accent-primary)] transition-colors"
              aria-label="Code360 Profile"
            >
              <FaLaptopCode />
              <span>Code360</span>
            </Link>
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href={personalData.hackerrank}
              className="flex items-center gap-2 uppercase hover:text-[var(--accent-primary)] transition-colors"
              aria-label="HackerRank Profile"
            >
              <SiHackerrank aria-hidden="true" />
              <span>HackerRank</span>
            </Link>
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href={personalData.researchGate}
              className="flex items-center gap-2 uppercase hover:text-[var(--accent-primary)] transition-colors"
              aria-label="ResearchGate Profile"
            >
              <SiResearchgate aria-hidden="true" />
              <span>ResearchGate</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
