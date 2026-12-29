"use client";

import React, { useState, useMemo, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { galleryCategories, galleryData } from "@/utils/data/gallery-data";
import { FaTimes, FaExpand, FaCalendarAlt, FaMapMarkerAlt, FaFilePdf, FaArrowLeft } from "react-icons/fa";

export default function GalleryClient() {
  const [selectedCategory, setSelectedCategory] = useState("ALL EVENTS");
  const [activeModalItem, setActiveModalItem] = useState(null);

  // Close modal on Escape and lock body scroll while open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveModalItem(null);
      }
    };
    if (!activeModalItem) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeModalItem]);

  // Filter items
  const filteredItems = useMemo(() => {
    if (selectedCategory === "ALL EVENTS") return galleryData;
    return galleryData.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen py-10 lg:py-16 text-white">
      {/* Back to Home Link */}
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-gray-400 hover:text-[var(--accent-primary)] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-primary)] rounded px-2 py-1"
        >
          <FaArrowLeft size={12} />
          <span>BACK TO PORTFOLIO</span>
        </Link>
      </div>

      {/* Header aligned with portfolio palette and typography */}
      <div className="mb-10 lg:mb-12">
        <span className="text-xs sm:text-sm font-mono text-[var(--accent-primary)] block mb-2">
          (GALLERY)
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-4">
          Visual log
        </h1>
        <p className="text-sm sm:text-base lg:text-lg text-gray-300 max-w-2xl leading-relaxed">
          Hackathons, research work and club events — grouped by occasion.
        </p>
      </div>

      {/* Filter Category Pills */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-10 pb-4 border-b border-[var(--border-navy)]/60">
        {galleryCategories.map((cat) => {
          const isSelected = selectedCategory === cat;
          const count = cat === "ALL EVENTS"
            ? galleryData.length
            : galleryData.filter((i) => i.category === cat).length;

          // If category has zero items, don't show
          if (count === 0) return null;

          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`inline-flex items-center px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wide transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                isSelected
                  ? "bg-[var(--accent-primary)] text-[var(--accent-ink)] font-bold shadow-md shadow-[var(--accent-primary)]/20"
                  : "bg-[#10142e] text-gray-300 hover:text-white border border-[var(--border-indigo)] hover:border-[var(--accent-primary)]/50"
              }`}
            >
              <span>{cat}</span>
              {isSelected ? (
                <span className="ml-1.5 font-bold">({count})</span>
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Results Counter */}
      <div className="text-xs text-gray-300 mb-6 font-mono">
        Showing <span className="text-white font-semibold">{filteredItems.length}</span> of {galleryData.length} records
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {filteredItems.map((item, index) => (
          <div
            key={item.id}
            role="button"
            tabIndex={0}
            aria-label={`View details for ${item.title}`}
            onClick={() => setActiveModalItem(item)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveModalItem(item);
              }
            }}
            className="surface-card group relative rounded-2xl bg-[var(--bg-navy)]/90 border border-[var(--border-indigo)] overflow-hidden hover:border-[var(--accent-primary)]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] transition-[transform,border-color] motion-reduce:transition-none duration-200 hover:-translate-y-[3px] cursor-pointer flex flex-col text-left"
          >
            {/* Top gradient highlight */}
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

            {/* Image Container */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/40">
              <Image
                src={item.image}
                alt={item.title}
                fill
                priority={index < 2}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none"
              />

              {/* Hover overlay hint */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono text-white bg-black/70 border border-white/20">
                  <FaExpand size={11} />
                  <span>View Details</span>
                </span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <span className="inline-block mb-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold tracking-wide bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/25">
                  {item.category}
                </span>
                <h2 className="text-white font-bold text-base sm:text-lg mb-2 group-hover:text-[var(--accent-primary)] transition-colors line-clamp-2 leading-snug">
                  {item.title}
                </h2>
                <p className="text-gray-400 text-xs sm:text-sm line-clamp-2 mb-4 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-navy)]/60 flex flex-col gap-1.5 text-xs text-gray-300 font-mono">
                <div className="flex items-center gap-1.5 truncate">
                  <FaMapMarkerAlt size={11} className="text-[var(--accent-primary)] shrink-0" />
                  <span className="truncate">{item.venue}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <FaCalendarAlt size={11} className="text-violet-400 shrink-0" />
                  <span>{item.date}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Lightbox Viewer (portaled to body to sit above header and floating controls) */}
      {activeModalItem && typeof document !== "undefined" && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[1100] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn motion-reduce:animate-none"
          onClick={() => setActiveModalItem(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#0d122b] border border-[var(--border-indigo)] rounded-2xl overflow-hidden shadow-2xl shadow-indigo-950/80 flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 flex items-center justify-between border-b border-[var(--border-navy)]/80 bg-[var(--bg-deep)]">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] border border-[var(--accent-primary)]/30">
                  {activeModalItem.category}
                </span>
                <span className="text-xs text-gray-400 font-mono hidden sm:inline">
                  {activeModalItem.date}
                </span>
              </div>
              <button
                onClick={() => setActiveModalItem(null)}
                className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                aria-label="Close modal"
              >
                <FaTimes size={16} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto p-6 space-y-6">
              {/* High-res Image Preview */}
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-black/60 border border-[var(--border-indigo)]">
                <Image
                  src={activeModalItem.image}
                  alt={activeModalItem.title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>

              {/* Title & Description */}
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-tight">
                  {activeModalItem.title}
                </h2>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-4">
                  {activeModalItem.description}
                </p>

                {/* Venue & Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-mono text-gray-400 bg-[#121840] p-4 rounded-xl border border-[var(--border-indigo)]">
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-[var(--accent-primary)]" />
                    <span><strong>Venue:</strong> {activeModalItem.venue}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt className="text-violet-400" />
                    <span><strong>Occasion / Date:</strong> {activeModalItem.date}</span>
                  </div>
                </div>

                {/* Tags */}
                {activeModalItem.tags && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {activeModalItem.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-[var(--bg-chip)] text-gray-300 border border-[var(--border-chip)]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Credential ID badge if present */}
                {activeModalItem.credentialId && (
                  <div className="mt-4 p-3 rounded-lg bg-[#10163a] border border-[var(--border-chip)] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-gray-400">
                      Credential / Verification ID:
                    </span>
                    <span className="text-[var(--accent-primary)] font-semibold tracking-wide select-all bg-[#0a0f29] px-2.5 py-1 rounded border border-[var(--accent-primary)]/20">
                      {activeModalItem.credentialId}
                    </span>
                  </div>
                )}

                {/* PDF Link if present */}
                {activeModalItem.pdfUrl && (
                  <div className="mt-5">
                    <a
                      href={activeModalItem.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider bg-gradient-to-r from-pink-500 to-violet-600 text-white font-semibold hover:scale-[1.02] transition-transform motion-reduce:transition-none shadow-lg shadow-pink-500/20"
                    >
                      <FaFilePdf size={14} />
                      <span>View Official Certificate (PDF)</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
