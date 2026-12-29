"use client";

import { useState } from "react";
import { FaCheck, FaRegCopy } from "react-icons/fa";

export default function CopyDoiButton({ doi }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(doi);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy DOI ${doi}`}
      className="inline-flex min-h-7 items-center gap-1 rounded border border-[var(--border-blue)] bg-[var(--bg-chip)]/70 px-2 py-0.5 font-mono text-[11px] text-gray-300 transition-colors duration-200 hover:border-[var(--accent-cyan)]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)] cursor-pointer"
    >
      {copied ? (
        <>
          <FaCheck size={10} className="text-[var(--accent-primary)]" aria-hidden="true" />
          <span className="text-[var(--accent-primary)]">Copied</span>
        </>
      ) : (
        <>
          <FaRegCopy size={10} aria-hidden="true" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
