"use client";

import Link from 'next/link';
import * as React from 'react';
import { FaExternalLinkAlt, FaGithub, FaStar, FaRegCopy, FaCheck } from 'react-icons/fa';

function ProjectCard({ project }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    const textToCopy = `// ${project.name}\nRole: ${project.role}\nTools: ${project.tools.join(', ')}\nDescription: ${project.description}\nCode: ${project.code || 'N/A'}${project.demo ? `\nDemo: ${project.demo}` : ''}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="surface-card from-[var(--bg-canvas)] border-[var(--border-subtle)] relative rounded-xl border bg-gradient-to-r to-[var(--bg-surface)] w-full overflow-hidden shadow-2xl transition-[transform,border-color] motion-reduce:transition-none duration-200 hover:-translate-y-0.5 hover:border-violet-400/60">
      <div className="flex flex-row">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
        <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
      </div>

      {/* Terminal Title Bar */}
      <div className="px-4 lg:px-6 py-3 flex items-center justify-between border-b border-indigo-950/60 bg-[var(--bg-canvas)]/90 gap-2">
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-mono text-gray-400 bg-[#121840] px-2 py-0.5 rounded border border-indigo-900/50">
            project_{project.id || 1}.ts
          </span>
        </div>

        <div className="flex-1 px-2 text-center min-w-0">
          <span className="text-[var(--accent-primary)] font-bold text-xs sm:text-sm lg:text-base tracking-wide truncate block">
            {project.name}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleCopy}
            aria-label="Copy project details"
            title={copied ? "Copied!" : "Copy project details"}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono text-gray-400 hover:text-white bg-[var(--bg-elevated)]/60 hover:bg-[var(--bg-elevated)] border border-violet-500/30 transition-[transform,opacity,background-color,border-color,color,box-shadow] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-primary)] cursor-pointer"
          >
            {copied ? (
              <>
                <FaCheck size={11} className="text-[var(--accent-primary)]" />
                <span className="text-[var(--accent-primary)] hidden sm:inline">Copied!</span>
              </>
            ) : (
              <>
                <FaRegCopy size={11} />
                <span className="hidden sm:inline">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Editor Body */}
      <div className="overflow-hidden px-4 lg:px-8 py-5 lg:py-7">
        <code className="font-mono text-xs md:text-sm lg:text-base leading-relaxed">
          <div className="blink">
            <span className="mr-2 text-pink-500">const</span>
            <span className="mr-2 text-white">project</span>
            <span className="mr-2 text-pink-500">=</span>
            <span className="text-gray-400">{'{'}</span>
          </div>
          <div className="my-1">
            <span className="ml-4 lg:ml-8 mr-2 text-white">name:</span>
            <span className="text-gray-400">{`'`}</span>
            <span className="text-amber-300">{project.name}</span>
            <span className="text-gray-400">{`',`}</span>
          </div>

          <div className="ml-4 lg:ml-8 mr-2 my-1">
            <span className="text-white">tools:</span>
            <span className="text-gray-400">{` ['`}</span>
            {project.tools.map((tag, i) => (
              <React.Fragment key={i}>
                <span className="text-amber-300 hover:text-[var(--accent-primary)] transition-colors cursor-default">
                  {tag}
                </span>
                {project.tools?.length - 1 !== i && (
                  <span className="text-gray-400">{`', '`}</span>
                )}
              </React.Fragment>
            ))}
            <span className="text-gray-400">{`'],`}</span>
          </div>

          <div className="my-1">
            <span className="ml-4 lg:ml-8 mr-2 text-white">myRole:</span>
            <span className="text-gray-400">{`'`}</span>
            <span className="text-orange-400">{project.role}</span>
            <span className="text-gray-400">{`',`}</span>
          </div>

          <div className="ml-4 lg:ml-8 mr-2 my-1">
            <span className="text-white">description:</span>
            <span className="text-gray-400">{` '`}</span>
            <span className="text-cyan-300/90 leading-relaxed">{project.description}</span>
            <span className="text-gray-400">{`',`}</span>
          </div>
          <div><span className="text-gray-400">{`};`}</span></div>
        </code>

        {/* Compact Verified Architecture Flow (Flagship Projects) */}
        {Array.isArray(project.architecture) && project.architecture.length > 0 && (
          <div
            className="mt-5 rounded-lg border border-[var(--border-blue)]/80 bg-[var(--bg-deep)]/65 p-3"
            aria-label={`${project.name} architecture flow`}
            data-architecture-preview="true"
          >
            <p className="mb-2 font-mono text-[11px] text-gray-300">
              System Architecture
            </p>
            <ol className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {project.architecture.map((stage, idx) => (
                <li key={stage} className="flex items-center gap-1.5 sm:gap-2">
                  <span className="rounded-md border border-violet-500/30 bg-[var(--bg-chip)] px-2.5 py-1 font-mono text-[11px] text-gray-100">
                    {stage}
                  </span>
                  {idx < project.architecture.length - 1 && (
                    <span aria-hidden="true" className="font-mono text-xs text-[var(--accent-primary)]">
                      /
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Action Buttons & Badges */}
        <div className="mt-6 flex flex-wrap items-center gap-3 pt-3 border-t border-[var(--border-subtle)]/40">
          {project.code && (
            <Link
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-primary)]/60 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)] transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 hover:bg-[var(--accent-primary)] hover:text-[var(--bg-canvas)] focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus:outline-none"
            >
              <FaGithub size={13} />
              <span>Code</span>
            </Link>
          )}

          {project.demo && (
            <Link
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-pink-500/60 bg-pink-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-pink-400 transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 hover:bg-pink-500 hover:text-white focus-visible:ring-2 focus-visible:ring-pink-400 focus:outline-none shadow-sm hover:shadow-pink-500/25"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <FaExternalLinkAlt size={11} />
              <span>Live Demo</span>
            </Link>
          )}

          {project.stars && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold text-amber-300 shadow-sm">
              <FaStar size={11} className="text-amber-400" />
              <span>{project.stars} Stars</span>
            </span>
          )}

          {!project.code && !project.demo && (
            <span className="inline-flex items-center gap-2 rounded-full border border-gray-600/60 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-gray-400">
              Source Coming Soon
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
