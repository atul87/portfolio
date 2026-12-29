"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { personalData } from "@/utils/data/personal-data";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef(null);

  const toggleMenu = () => setIsOpen(!isOpen);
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

  return (
    <nav className="bg-transparent" aria-label="Primary navigation">
      <div className="flex items-center justify-between py-5">
        <div className="flex flex-shrink-0 items-center">
          <Link
            href="/"
            className=" text-[var(--accent-primary)] text-3xl font-bold">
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
            className={`block h-[2px] w-6 bg-white rounded transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 ${
              isOpen ? "rotate-45 translate-y-[7px]" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-6 bg-white rounded transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-6 bg-white rounded transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 ${
              isOpen ? "-rotate-45 -translate-y-[7px]" : ""
            }`}
          />
        </button>

        {/* Desktop nav — visible at lg+ so tablet portrait uses drawer cleanly */}
        <ul className="hidden lg:flex lg:h-auto lg:w-auto lg:flex-row lg:items-center lg:space-x-0.5 lg:border-0 lg:opacity-100 text-sm" id="navbar-default">
          <li>
            <Link className="block px-2.5 xl:px-4 py-2 no-underline outline-none hover:no-underline whitespace-nowrap" href="/#about">
              <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">ABOUT</div>
            </Link>
          </li>
          <li>
            <Link className="block px-2.5 xl:px-4 py-2 no-underline outline-none hover:no-underline whitespace-nowrap" href="/#experience"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">EXPERIENCE</div></Link>
          </li>
          <li>
            <Link className="block px-2.5 xl:px-4 py-2 no-underline outline-none hover:no-underline whitespace-nowrap" href="/#skills"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">SKILLS</div></Link>
          </li>
          <li>
            <Link className="block px-2.5 xl:px-4 py-2 no-underline outline-none hover:no-underline whitespace-nowrap" href="/#education"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">EDUCATION</div></Link>
          </li>
          <li>
            <Link className="block px-2.5 xl:px-4 py-2 no-underline outline-none hover:no-underline whitespace-nowrap" href="/blog"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">BLOGS</div></Link>
          </li>
          <li>
            <Link className="block px-2.5 xl:px-4 py-2 no-underline outline-none hover:no-underline whitespace-nowrap" href="/#projects"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">PROJECTS</div></Link>
          </li>
          <li>
            <Link className="block px-2.5 xl:px-4 py-2 no-underline outline-none hover:no-underline whitespace-nowrap" href="/#research"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">RESEARCH</div></Link>
          </li>
          <li>
            <Link className="block px-2.5 xl:px-4 py-2 no-underline outline-none hover:no-underline whitespace-nowrap" href="/gallery"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">GALLERY</div></Link>
          </li>
          <li>
            <Link className="block px-2.5 xl:px-4 py-2 no-underline outline-none hover:no-underline whitespace-nowrap" href="/#contact"><div className="text-sm text-[var(--accent-primary)] font-medium transition-colors duration-300 hover:text-pink-600">CONTACT</div></Link>
          </li>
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
          className={`fixed top-0 right-0 h-full w-64 bg-[var(--bg-canvas)] border-l border-[var(--border-blue)] z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${
            isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0 invisible pointer-events-none"
          }`}
          aria-hidden={!isOpen}
        >
          <div className="flex flex-col pt-20 px-6 gap-2">
            <Link className="block py-3 no-underline outline-none hover:no-underline border-b border-[var(--border-blue)]" href="/#about" onClick={closeMenu}>
              <span className="text-sm text-white transition-colors duration-300 hover:text-pink-600">ABOUT</span>
            </Link>
            <Link className="block py-3 no-underline outline-none hover:no-underline border-b border-[var(--border-blue)]" href="/#experience" onClick={closeMenu}>
              <span className="text-sm text-white transition-colors duration-300 hover:text-pink-600">EXPERIENCE</span>
            </Link>
            <Link className="block py-3 no-underline outline-none hover:no-underline border-b border-[var(--border-blue)]" href="/#skills" onClick={closeMenu}>
              <span className="text-sm text-white transition-colors duration-300 hover:text-pink-600">SKILLS</span>
            </Link>
            <Link className="block py-3 no-underline outline-none hover:no-underline border-b border-[var(--border-blue)]" href="/#education" onClick={closeMenu}>
              <span className="text-sm text-white transition-colors duration-300 hover:text-pink-600">EDUCATION</span>
            </Link>
            <Link className="block py-3 no-underline outline-none hover:no-underline border-b border-[var(--border-blue)]" href="/blog" onClick={closeMenu}>
              <span className="text-sm text-white transition-colors duration-300 hover:text-pink-600">BLOGS</span>
            </Link>
            <Link className="block py-3 no-underline outline-none hover:no-underline border-b border-[var(--border-blue)]" href="/#projects" onClick={closeMenu}>
              <span className="text-sm text-white transition-colors duration-300 hover:text-pink-600">PROJECTS</span>
            </Link>
            <Link className="block py-3 no-underline outline-none hover:no-underline border-b border-[var(--border-blue)]" href="/#research" onClick={closeMenu}>
              <span className="text-sm text-white transition-colors duration-300 hover:text-pink-600">RESEARCH</span>
            </Link>
            <Link className="block py-3 no-underline outline-none hover:no-underline border-b border-[var(--border-blue)]" href="/gallery" onClick={closeMenu}>
              <span className="text-sm text-white transition-colors duration-300 hover:text-pink-600">GALLERY</span>
            </Link>
            <Link className="block py-3 no-underline outline-none hover:no-underline" href="/#contact" onClick={closeMenu}>
              <span className="text-sm text-[var(--accent-primary)] transition-colors duration-300 hover:text-pink-600">CONTACT</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
