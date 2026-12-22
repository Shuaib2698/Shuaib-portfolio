"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";

const navLinks = [
  { title: "Home", path: "#home" },
  { title: "About", path: "#about" },
  { title: "Experience", path: "#experience" },
  { title: "Projects", path: "#projects" },
  { title: "Skills", path: "#skills" },
  { title: "Contact", path: "#contact" },
];

const Navbar = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <nav
        className={`pointer-events-auto mx-auto max-w-5xl transition-all duration-300 border ${
          navbarOpen ? "rounded-3xl" : "rounded-full"
        } ${
          scrolled
            ? "bg-[#19112b]/90 border-amber-400/30 shadow-[0_12px_40px_rgba(9,5,18,0.75)] backdrop-blur-xl"
            : "bg-[#19112b]/75 border-purple-400/20 shadow-[0_8px_30px_rgba(9,5,18,0.55)] backdrop-blur-lg"
        }`}
      >
        <div className="px-5 sm:px-7 py-3 flex justify-between items-center">
          <Link
            href="#home"
            className="text-lg sm:text-xl font-extrabold tracking-tight text-white flex items-center gap-2.5"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[rgb(var(--primary-color))] shadow-[0_0_12px_rgb(var(--primary-color))]" />
            <span>
              Shuaib<span className="text-[rgb(var(--primary-color))]">.dev</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-7">
            {navLinks.map((link, index) => (
              <Link key={index} href={link.path} className="nav-link text-sm">
                {link.title}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <Link
              href="#contact"
              className="px-4 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-[rgb(var(--primary-color))] to-amber-500 text-[#130d1f] shadow-[0_4px_16px_rgba(245,158,11,0.3)] hover:shadow-[0_6px_22px_rgba(245,158,11,0.5)] hover:-translate-y-0.5 transition-all inline-block"
            >
              Hire Me
            </Link>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setNavbarOpen(!navbarOpen)}
              aria-label="Toggle Menu"
              className="p-2 rounded-full border border-purple-400/25 text-[rgb(var(--primary-color))] hover:bg-purple-900/40 transition-colors"
            >
              {navbarOpen ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown inside the curved floating pill */}
        {navbarOpen && (
          <div className="md:hidden px-6 pb-5 pt-2 border-t border-purple-400/15">
            <ul className="flex flex-col space-y-3">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.path}
                    className="nav-link block py-1 text-sm"
                    onClick={() => setNavbarOpen(false)}
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="#contact"
                  onClick={() => setNavbarOpen(false)}
                  className="block text-center w-full py-2 rounded-full text-xs font-bold bg-gradient-to-r from-[rgb(var(--primary-color))] to-amber-500 text-[#130d1f]"
                >
                  Hire Me
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;