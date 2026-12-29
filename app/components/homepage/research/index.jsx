// @flow strict
import Link from 'next/link';
import { FaExternalLinkAlt, FaAward } from 'react-icons/fa';
import { MdOutlineScience, MdMenuBook } from 'react-icons/md';
import { SiResearchgate } from 'react-icons/si';
import SectionDivider from '@/app/components/layout/section-divider';
import CopyDoiButton from './copy-doi-button';
import { researchData } from '@/utils/data/research-data';
import { personalData } from '@/utils/data/personal-data';

function ResearchContours({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 280 200" fill="none" className={className}>
      {Array.from({ length: 8 }).map((_, i) => (
        <path
          key={i}
          d={`M ${280 - i * 18} -8 C ${215 - i * 12} ${70 + i * 10}, ${180 - i * 8} ${140 + i * 8}, 290 ${208 - i * 10}`}
          stroke="var(--accent-cyan)"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}

export default function ResearchSection() {
  return (
    <section
      id="research"
      data-ambient-section="research"
      className="section-wash section-wash--research relative z-40 my-16 lg:my-28 scroll-mt-20 overflow-hidden"
    >
      <SectionDivider tone="cyan" />
      <ResearchContours className="pointer-events-none absolute top-4 right-0 h-44 w-60 opacity-80" />

      <div className="relative z-10 flex justify-center my-6 lg:py-8">
        <div className="flex items-center">
          <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-r from-transparent to-[var(--accent-cyan)]/60"></span>
          <h2 className="bg-[var(--bg-elevated)] border border-[var(--border-blue)] w-fit text-white p-2 px-5 text-xl rounded-md font-semibold tracking-wide flex items-center gap-2">
            <MdOutlineScience className="text-cyan-400" size={22} aria-hidden="true" />
            Research & Publications
          </h2>
          <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-l from-transparent to-[var(--accent-cyan)]/60"></span>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 pt-6">
        {researchData.map((paper) => (
          <div
            key={paper.id}
            className="surface-card rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-section)]/85 backdrop-blur-sm p-6 lg:p-8 flex flex-col justify-between transition-[transform,border-color] motion-reduce:transition-none duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 group"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-pink-500/10 text-pink-400 border border-pink-500/30">
                  <MdMenuBook size={14} />
                  {paper.venue}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/30">
                  <FaAward size={11} />
                  {paper.status}
                </span>
              </div>

              <h3 className="text-lg lg:text-xl font-bold text-white group-hover:text-pink-300 transition-colors leading-snug mb-3">
                {paper.title}
              </h3>

              <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-mono text-gray-300">
                <span>
                  DOI: <span className="text-[var(--accent-primary)]">{paper.doi}</span>
                </span>
                <CopyDoiButton doi={paper.doi} />
              </div>

              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                {paper.description}
              </p>
            </div>

            <div>
              <div className="flex flex-wrap gap-1.5 mb-6">
                {paper.topics.map((topic, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 text-xs rounded-md bg-[#111736] text-violet-300 border border-[#20285a]"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <Link
                  href={paper.doiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-pink-500/25 focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus:outline-none"
                  aria-label={`Read ${paper.title} on IEEE Xplore`}
                >
                  <span>View on IEEE Xplore</span>
                  <FaExternalLinkAlt size={12} />
                </Link>
                <span className="text-xs text-gray-400 font-mono">IEEE · {paper.year}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ResearchGate Profile Action */}
      <div className="flex justify-center mt-8 lg:mt-10">
        <Link
          href={personalData.researchGate}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#101435] border border-[var(--border-indigo)] hover:border-[var(--accent-researchgate)] text-gray-200 hover:text-white transition-[transform,opacity,background-color,border-color,color,box-shadow] shadow-xl hover:shadow-[var(--accent-researchgate)]/20 font-mono text-xs sm:text-sm font-semibold group cursor-pointer"
          aria-label="ResearchGate Profile - Atul"
        >
          <SiResearchgate aria-hidden="true" className="text-[var(--accent-researchgate)] group-hover:scale-110 transition-transform motion-reduce:transition-none" size={22} />
          <span>View Full Research Profile on ResearchGate</span>
          <FaExternalLinkAlt size={12} className="text-gray-400 group-hover:text-white transition-colors" />
        </Link>
      </div>
    </section>
  );
}
