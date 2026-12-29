"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FaMapMarkerAlt, FaExternalLinkAlt, FaDirections, FaCheck, FaCopy, FaGraduationCap, FaGlobeAmericas } from "react-icons/fa";
import { SiGooglemaps } from "react-icons/si";

export default function KanpurMapCard() {
  const [copied, setCopied] = useState(false);

  const fullAddress = "Awas Vikas, Hanspuram, Naubasta, Kanpur, Uttar Pradesh, India - 208021";
  const mapEmbedUrl = "https://maps.google.com/maps?q=awas%20vikas%20hanspuram%20naubasta%20kanpur&t=&z=14&ie=UTF8&iwloc=&output=embed";
  const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=awas+vikas+hanspuram+naubasta+kanpur";
  const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=awas+vikas+hanspuram+naubasta+kanpur";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("Awas Vikas, Hanspuram, Naubasta, Kanpur, Uttar Pradesh, India - 208021");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <div className="w-full rounded-2xl border border-[var(--border-panel)] bg-[var(--bg-panel)]/90 hover:border-[var(--accent-primary)]/60 transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 p-4 sm:p-5 relative overflow-hidden shadow-2xl shadow-indigo-950/40">
      {/* Ambient background glow */}
      <Image
        src="/blur-23.svg"
        alt="Ambient Glow"
        width={1080}
        height={200}
        loading="lazy"
        className="absolute bottom-0 right-0 opacity-70 pointer-events-none -z-10"
      />

      {/* Card Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border-indigo)]">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
            <SiGooglemaps size={18} aria-hidden="true" />
          </div>
          <div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              Location & Native Base
            </span>
            <p className="text-[11px] text-gray-400 font-mono">
              Kanpur, Uttar Pradesh, India
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse motion-reduce:animate-none" />
          Native Base
        </span>
      </div>

      {/* Google Map iframe */}
      <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full min-h-[240px] sm:min-h-[270px] rounded-xl overflow-hidden border border-[var(--border-panel)] hover:border-[var(--accent-primary)]/50 transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 bg-[var(--bg-deep)] shadow-inner mb-4">
        <iframe
          src={mapEmbedUrl}
          title="Google Maps Location - Awas Vikas Hanspuram Naubasta Kanpur"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full filter contrast-[1.05] brightness-[0.92] hover:brightness-100 transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300"
        />
      </div>

      {/* Address Details & Metadata */}
      <div className="space-y-3">
        <div className="p-3.5 rounded-xl bg-[var(--bg-indigo)]/70 border border-[#1d2760] flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <FaMapMarkerAlt className="text-pink-400 mt-1 shrink-0" size={15} />
            <div>
              <p className="text-xs sm:text-sm font-semibold text-white leading-tight">
                Awas Vikas, Hanspuram
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                Naubasta, Kanpur, Uttar Pradesh — 208021
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono bg-[#1b2358] hover:bg-[#253075] text-gray-300 hover:text-white border border-[#2a3680] transition-colors shrink-0 cursor-pointer"
            title="Copy address"
          >
            {copied ? (
              <>
                <FaCheck size={11} className="text-[var(--accent-primary)]" />
                <span className="text-[var(--accent-primary)]">Copied!</span>
              </>
            ) : (
              <>
                <FaCopy size={11} />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Location Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono bg-[var(--bg-chip)] text-gray-300 border border-[var(--border-chip)]">
            <FaMapMarkerAlt size={10} className="text-[var(--accent-primary)]" aria-hidden="true" />
            <span>Naubasta, Kanpur</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono bg-[var(--bg-chip)] text-[var(--accent-primary)] border border-[var(--border-chip)]">
            <FaGraduationCap size={11} className="text-[var(--accent-primary)]" aria-hidden="true" />
            <span>Final-Year B.Tech CSE (&apos;27)</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono bg-[var(--bg-chip)] text-gray-300 border border-[var(--border-chip)]">
            <FaGlobeAmericas size={10} className="text-violet-400" aria-hidden="true" />
            <span>Relocation / Remote Ready</span>
          </span>
        </div>

        {/* Quick Action Buttons */}
        <div className="pt-2 border-t border-[var(--border-indigo)]/60 flex flex-wrap items-center justify-between gap-2">
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-violet-600/30 hover:bg-violet-600/50 text-violet-200 border border-violet-500/40 hover:border-violet-400 transition-[transform,opacity,background-color,border-color,color,box-shadow] cursor-pointer"
          >
            <FaExternalLinkAlt size={11} />
            <span>Open in Maps</span>
          </a>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-[var(--accent-primary)]/20 hover:bg-[var(--accent-primary)]/30 text-[var(--accent-primary)] border border-[var(--accent-primary)]/40 hover:border-[var(--accent-primary)] transition-[transform,opacity,background-color,border-color,color,box-shadow] cursor-pointer"
          >
            <FaDirections size={12} />
            <span>Get Directions</span>
          </a>
        </div>
      </div>
    </div>
  );
}
