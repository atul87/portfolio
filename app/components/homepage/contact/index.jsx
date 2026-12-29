// @flow strict
import { personalData } from '@/utils/data/personal-data';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { BiLogoLinkedin } from "react-icons/bi";
import { CiLocationOn } from "react-icons/ci";
import { FaLaptopCode } from 'react-icons/fa';
import { IoLogoGithub, IoMdCall } from "react-icons/io";
import { MdAlternateEmail } from "react-icons/md";
import { SiGeeksforgeeks, SiHackerrank, SiLeetcode, SiResearchgate } from "react-icons/si";
import SectionDivider from '@/app/components/layout/section-divider';

const ContactForm = dynamic(() => import('./contact-form'), {
  loading: () => (
    <div className="max-w-3xl rounded-lg border border-[#464c6a] p-3 lg:p-5">
      <p className="text-sm text-[var(--text-secondary)]">Loading contact form...</p>
    </div>
  ),
});

function ContactSection() {
  return (
    <section
      id="contact"
      data-ambient-section="contact"
      className="section-wash section-wash--contact my-16 lg:my-24 relative pt-6 text-white scroll-mt-20"
    >
      <SectionDivider tone="teal" />
      <div className="relative z-10 hidden lg:flex flex-col items-center absolute top-24 -right-8">
        <span className="bg-[var(--bg-elevated)] border border-[var(--border-blue)] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md">
          CONTACT
        </span>
        <span className="h-36 w-[1px] bg-gradient-to-b from-[var(--accent-primary)]/50 to-transparent"></span>
      </div>
      <div className="relative z-10 pt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        <ContactForm />
        <div className="lg:w-3/4 ">
          <div className="surface-card mb-7 rounded-xl border border-[var(--border-blue)] bg-[var(--bg-section)]/80 p-4 backdrop-blur-sm">
            <p className="font-mono text-xs font-medium text-[var(--accent-primary)]">
              Final-Year B.Tech CSE | Expected Graduation: 2027
            </p>
            <p className="mt-1 text-sm text-gray-300">
              Open to AI/ML and Full-Stack engineering roles, research collaborations, and remote or relocation opportunities.
            </p>
          </div>
          <div className="flex flex-col gap-5 lg:gap-9">
            <p className="text-sm md:text-xl flex items-center gap-3">
              <MdAlternateEmail
                className="bg-[var(--icon-surface)] p-2 rounded-full hover:bg-[var(--accent-primary)] hover:scale-110 transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 text-gray-800 cursor-pointer"
                size={36}
              />
              <a href={`mailto:${personalData.email}`} className="hover:text-[var(--accent-primary)] transition-colors duration-200">
                {personalData.email}
              </a>
            </p>
            {personalData.secondaryEmail && (
              <p className="text-sm md:text-xl flex items-center gap-3">
                <MdAlternateEmail
                  className="bg-[var(--icon-surface)] p-2 rounded-full hover:bg-[var(--accent-primary)] hover:scale-110 transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 text-gray-800 cursor-pointer"
                  size={36}
                />
                <a href={`mailto:${personalData.secondaryEmail}`} className="hover:text-[var(--accent-primary)] transition-colors duration-200">
                  {personalData.secondaryEmail}
                </a>
              </p>
            )}
            <p className="text-sm md:text-xl flex items-center gap-3">
              <IoMdCall
                className="bg-[var(--icon-surface)] p-2 rounded-full hover:bg-[var(--accent-primary)] hover:scale-110 transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 text-gray-800 cursor-pointer"
                size={36}
              />
              <a href={`tel:${personalData.phone}`} className="hover:text-[var(--accent-primary)] transition-colors duration-200">
                {personalData.phone}
              </a>
            </p>
            <p className="text-sm md:text-xl flex items-center gap-3">
              <CiLocationOn
                className="bg-[var(--icon-surface)] p-2 rounded-full hover:bg-[var(--accent-primary)] hover:scale-110 transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 text-gray-800 cursor-pointer"
                size={36}
              />
              <span>
                {personalData.address}
              </span>
            </p>
          </div>
          <div className="mt-8 lg:mt-16 flex flex-wrap items-center gap-3 lg:gap-8">
            <Link target="_blank" rel="noopener noreferrer" href={personalData.github} aria-label="GitHub Profile">
              <IoLogoGithub
                className="bg-[var(--icon-surface)] p-3 rounded-full hover:bg-[var(--accent-primary)] hover:scale-110 transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 text-gray-800 cursor-pointer"
                size={48}
              />
            </Link>
            <Link target="_blank" rel="noopener noreferrer" href={personalData.linkedIn} aria-label="LinkedIn Profile">
              <BiLogoLinkedin
                className="bg-[var(--icon-surface)] p-3 rounded-full hover:bg-[var(--accent-primary)] hover:scale-110 transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 text-gray-800 cursor-pointer"
                size={48}
              />
            </Link>
            <Link target="_blank" rel="noopener noreferrer" href={personalData.leetcode} aria-label="LeetCode Profile">
              <SiLeetcode
                aria-hidden="true"
                className="bg-[var(--icon-surface)] p-3 rounded-full hover:bg-[var(--accent-primary)] hover:scale-110 transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 text-gray-800 cursor-pointer"
                size={48}
              />
            </Link>
            <Link target="_blank" rel="noopener noreferrer" href={personalData.geeksforgeeks} aria-label="GeeksforGeeks Profile">
              <SiGeeksforgeeks
                aria-hidden="true"
                className="bg-[var(--icon-surface)] p-3 rounded-full hover:bg-[var(--accent-primary)] hover:scale-110 transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 text-gray-800 cursor-pointer"
                size={48}
              />
            </Link>
            <Link target="_blank" rel="noopener noreferrer" href={personalData.code360} aria-label="Naukri Code360 Profile">
              <FaLaptopCode
                className="bg-[var(--icon-surface)] p-3 rounded-full hover:bg-[var(--accent-primary)] hover:scale-110 transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 text-gray-800 cursor-pointer"
                size={48}
              />
            </Link>
            <Link target="_blank" rel="noopener noreferrer" href={personalData.hackerrank} aria-label="HackerRank Profile">
              <SiHackerrank
                aria-hidden="true"
                className="bg-[var(--icon-surface)] p-3 rounded-full hover:bg-[var(--accent-primary)] hover:scale-110 transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 text-gray-800 cursor-pointer"
                size={48}
              />
            </Link>
            <Link target="_blank" rel="noopener noreferrer" href={personalData.researchGate} aria-label="ResearchGate Profile">
              <SiResearchgate
                aria-hidden="true"
                className="bg-[var(--icon-surface)] p-3 rounded-full hover:bg-[var(--accent-primary)] hover:scale-110 transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 text-gray-800 cursor-pointer"
                size={48}
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
