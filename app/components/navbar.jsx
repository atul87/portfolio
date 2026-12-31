"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { personalData } from "@/utils/data/personal-data";

const NAV_ITEMS = [
  { href: "/#about", label: "ABOUT", sectionId: "about" },
  { href: "/#experience", label: "EXPERIENCE", sectionId: "experience" },
  { href: "/#skills", label: "SKILLS", sectionId: "skills" },
  { href: "/#education", label: "EDUCATION", sectionId: "education" },
  { href: "/blog", label: "BLOGS", routePrefix: "/blog" },
  { href: "/#projects", label: "PROJECTS", sectionId: "projects" },
  { href: "/#research", label: "RESEARCH", sectionId: "research" },
  { href: "/gallery", label: "GALLERY", routePrefix: "/gallery" },
  { href: "/#contact", label: "CONTACT", sectionId: "contact", accent: true },
];

function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef(null);
  const progressRef = useRef(null);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      menuButton?.focus();
    };
  }, [isOpen]);

  // Sticky hairline border + rAF fallback for browsers without CSS scroll-driven animation
  useEffect(() => {
    const supportsScrollTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports?.("animation-timeline", "scroll()");
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 12);

      if (!supportsScrollTimeline && !prefersReducedMotion && progressRef.current) {
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0;
        progressRef.current.style.setProperty("--scroll-progress", progress.toFixed(4));
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Scroll-aware active section indicator via IntersectionObserver
  useEffect(() => {
    if (pathname !== "/") {
      return undefined;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.sectionId).filter(Boolean);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.05, 0.2, 0.4],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const currentSection = pathname === "/" ? activeSection : "";

  const isItemActive = (item) => {
    if (item.routePrefix) {
      return pathname?.startsWith(item.routePrefix);
    }
    return pathname === "/" && item.sectionId === currentSection;
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        scrolled
          ? "border-[var(--border-blue)]/70 bg-[var(--bg-canvas)]/80 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="site-container bg-transparent" aria-label="Primary navigation">
        <div className="flex items-center justify-between py-4">
          <div className="flex flex-shrink-0 items-center">
            <Link
              href="/"
              className="font-display text-3xl font-bold tracking-tight text-[var(--accent-primary)] transition-opacity duration-200 hover:opacity-90"
            >
              {personalData.name}
            </Link>
          </div>

          {/* Hamburger button — visible below lg (mobile & tablet portrait) */}
          <button
            ref={menuButtonRef}
            className="lg:hidden flex min-h-11 min-w-11 flex-col items-center justify-center gap-[5px] rounded-md p-2 z-[60] cursor-pointer"
            onClick={toggleMenu}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
          >
            <span
              className={`block h-[2px] w-6 bg-white rounded transition-[transform,opacity,background-color,border-color,color,box-shadow] motion-reduce:transition-none duration-300 ${
                isOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-6 bg-white rounded transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-6 bg-white rounded transition-[transform,opacity,background-color,border-color,color,box-shadow] motion-reduce:transition-none duration-300 ${
                isOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </button>

          {/* Desktop nav — visible at lg+ so tablet portrait uses drawer cleanly */}
          <ul
            className="hidden lg:flex lg:h-auto lg:w-auto lg:flex-row lg:items-center lg:gap-1 lg:border-0 lg:opacity-100 text-sm"
            id="navbar-default"
          >
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <li key={item.href}>
                  <Link
                    className={`group relative inline-flex items-center justify-center rounded-xl px-2.5 xl:px-3.5 py-2 no-underline outline-none hover:no-underline whitespace-nowrap transition-transform duration-200 hover:-translate-y-px active:translate-y-0 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] ${
                      active
                        ? "bg-[var(--accent-primary)] text-[var(--accent-ink)] shadow-[0_6px_18px_rgba(22,242,179,0.22)]"
                        : ""
                    }`}
                    href={item.href}
                    aria-current={active ? (item.routePrefix ? "page" : "location") : undefined}
                    data-nav-active={active ? "true" : "false"}
                  >
                    {!active && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-xl border border-[var(--border-blue)] bg-[var(--bg-elevated)]/90 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                      />
                    )}
                    <span
                      className={`relative z-10 text-xs xl:text-sm transition-colors duration-200 ${
                        active
                          ? "font-semibold text-[var(--accent-ink)]"
                          : item.accent
                            ? "font-semibold text-[var(--accent-primary)] group-hover:text-white"
                            : "font-medium text-white group-hover:text-[var(--accent-primary)]"
                      }`}
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile/tablet drawer overlay */}
          {isOpen && (
            <div
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              onClick={closeMenu}
              aria-hidden="true"
            />
          )}

          {/* Mobile/tablet slide-in menu */}
          <div
            className={`fixed top-0 right-0 h-full w-64 bg-[var(--bg-canvas)] border-l border-[var(--border-blue)] z-50 transform transition-transform motion-reduce:transition-none duration-300 ease-in-out lg:hidden ${
              isOpen
                ? "translate-x-0 opacity-100"
                : "translate-x-full opacity-0 invisible pointer-events-none"
            }`}
            aria-hidden={!isOpen}
          >
            <div className="flex flex-col pt-20 px-6 gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <Link
                  key={item.href}
                  className={`block py-3 no-underline outline-none hover:no-underline ${
                    idx < NAV_ITEMS.length - 1 ? "border-b border-[var(--border-blue)]" : ""
                  }`}
                  href={item.href}
                  onClick={closeMenu}
                >
                  <span
                    className={`text-sm transition-colors duration-200 ${
                      item.accent || isItemActive(item)
                        ? "text-[var(--accent-primary)] hover:text-pink-400"
                        : "text-white hover:text-pink-400"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>
      <div
        ref={progressRef}
        aria-hidden="true"
        data-scroll-progress="true"
        className="scroll-progress-bar"
      />
    </header>
  );
}

export default Navbar;
