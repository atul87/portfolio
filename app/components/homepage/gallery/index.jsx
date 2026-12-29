import React from "react";
import Image from "next/image";
import Link from "next/link";
import { galleryData } from "@/utils/data/gallery-data";
import { FaArrowRight, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";

function GallerySection() {
  // Highlight top 4 real photos on the homepage
  const featuredGlimpses = galleryData.slice(0, 4);

  return (
    <div id="gallery" className="relative z-50 border-t my-12 lg:my-24 border-[var(--border-muted)] scroll-mt-20">
      <div className="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-6 left-[42%] translate-x-1/2 filter blur-3xl opacity-20 pointer-events-none"></div>

      {/* Top Gradient Divider */}
      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full" />
        </div>
      </div>

      {/* Section Header */}
      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-24 h-[2px] bg-[var(--bg-elevated)]"></span>
          <h2 className="bg-[var(--bg-elevated)] w-fit text-white p-2 px-5 text-xl rounded-md font-semibold tracking-wide">
            Visual Log & Glimpses
          </h2>
          <span className="w-24 h-[2px] bg-[var(--bg-elevated)]"></span>
        </div>
      </div>

      <div className="text-center max-w-xl mx-auto mb-10 px-4">
        <p className="text-sm md:text-base text-gray-400">
          Hackathons, research work, and campus events — captured on stage and in the lab.
        </p>
      </div>

      {/* Featured Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredGlimpses.map((item) => (
            <Link
              key={item.id}
              href="/gallery"
              className="group relative rounded-2xl bg-[var(--bg-navy)]/90 border border-[var(--border-indigo)] overflow-hidden hover:border-[var(--accent-primary)]/60 transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-indigo-950/60 flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/40">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="inline-block mb-2 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/25">
                    {item.category}
                  </span>
                  <h3 className="text-white font-bold text-sm mb-2 group-hover:text-[var(--accent-primary)] transition-colors line-clamp-2 leading-snug">
                    {item.title}
                  </h3>
                </div>
                <div className="pt-2 border-t border-[var(--border-navy)]/60 text-[11px] text-gray-400 font-mono flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 truncate">
                    <FaMapMarkerAlt size={10} className="text-[var(--accent-primary)] shrink-0" />
                    <span className="truncate">{item.venue}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FaCalendarAlt size={10} className="text-violet-400 shrink-0" />
                    <span>{item.date}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center mt-10">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-3 text-xs md:text-sm font-semibold uppercase tracking-wider text-white transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-violet-900/30 focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus:outline-none"
          >
            <span>Explore All Events & Visual Log ({galleryData.length})</span>
            <FaArrowRight size={12} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default GallerySection;
