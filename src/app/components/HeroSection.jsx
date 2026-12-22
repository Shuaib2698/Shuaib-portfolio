"use client";
import React from "react";
import { TypeAnimation } from "react-type-animation";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";
import { usePortfolioData } from "../hooks/usePortfolioData";

const HeroSection = () => {
  const { hero } = usePortfolioData();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 20 });

  const backCardX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const backCardY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
  const midCardX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const midCardY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const cutoutX = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      className="section-box py-12 sm:py-16 px-6 sm:px-10 lg:px-14 relative overflow-visible"
    >
      <div className="pointer-events-none absolute -top-24 -right-20 h-80 w-80 rounded-full bg-[rgba(var(--secondary-color),0.16)] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-[rgba(var(--primary-color),0.12)] blur-3xl" />

      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(var(--primary-color),0.12)] border border-[rgba(var(--primary-color),0.32)] text-[rgb(var(--primary-color))] text-xs font-semibold mb-6">
            <span className="h-2 w-2 rounded-full bg-[rgb(var(--primary-color))] animate-pulse" />
            {hero.badge}
          </div>

          <h1 className="text-purple-50 mb-4 text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Hello, I&apos;m{" "}
            <span className="block bg-gradient-to-r from-[rgb(var(--primary-color))] via-amber-300 to-amber-500 bg-clip-text text-transparent">
              {hero.name}
            </span>
            <span className="block mt-2 text-xl sm:text-2xl lg:text-3xl font-bold text-amber-200/90">
              <TypeAnimation
                key={(hero.titles || []).join("|")}
                sequence={(hero.titles || []).flatMap((title) => [title, 1600])}
                wrapper="span"
                speed={55}
                repeat={Infinity}
              />
            </span>
          </h1>

          <p className="text-purple-200/75 text-sm sm:text-base lg:text-lg leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0">
            {hero.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link href="#contact" className="btn-cyan text-center">
              Let&apos;s Work Together
            </Link>

            <a
              href={hero.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3 rounded-full border border-purple-400/25 bg-purple-950/40 hover:border-[rgb(var(--primary-color))] hover:bg-[rgba(var(--primary-color),0.12)] text-purple-50 font-semibold text-center transition-all duration-300"
            >
              Download Resume
            </a>
          </div>

          <div className="flex flex-row gap-3.5 mt-8 justify-center lg:justify-start">
            {[
              { href: hero.socialLinks?.github, icon: <FaGithub size={20} />, label: "GitHub" },
              { href: hero.socialLinks?.linkedin, icon: <FaLinkedin size={20} />, label: "LinkedIn" },
              { href: hero.socialLinks?.instagram, icon: <FaInstagram size={20} />, label: "Instagram" },
              { href: hero.socialLinks?.facebook, icon: <FaFacebook size={20} />, label: "Facebook" },
            ]
              .filter((s) => s.href)
              .map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="btn-hover-animation w-11 h-11 rounded-full border border-purple-400/25 bg-purple-950/40 flex items-center justify-center text-purple-200 hover:border-[rgb(var(--primary-color))] hover:bg-[rgb(var(--primary-color))] hover:text-[#130d1f]"
                >
                  {social.icon}
                </a>
              ))}
          </div>
        </motion.div>

        {/* Layered Architectural Deck + Transparent Cutout */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="lg:col-span-5 flex justify-center pt-6 pb-2"
        >
          <div className="relative w-[280px] h-[340px] sm:w-[330px] sm:h-[395px] lg:w-[360px] lg:h-[430px] group">
            <motion.div
              style={{ x: backCardX, y: backCardY }}
              initial={{ opacity: 0, rotate: 0 }}
              animate={{ opacity: 1, rotate: -6 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="absolute inset-4 rounded-3xl bg-gradient-to-br from-purple-600/30 to-purple-950/60 border border-purple-400/30 transition-transform duration-500 ease-out group-hover:-rotate-12 group-hover:-translate-x-3"
            />

            <motion.div
              style={{ x: midCardX, y: midCardY }}
              initial={{ opacity: 0, rotate: 0 }}
              animate={{ opacity: 1, rotate: 6 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="absolute inset-4 rounded-3xl bg-gradient-to-tr from-amber-500/25 to-purple-900/40 border border-amber-400/35 transition-transform duration-500 ease-out group-hover:rotate-12 group-hover:translate-x-3"
            />

            <div className="absolute inset-4 rounded-3xl bg-gradient-to-b from-[#23173b] to-[#140d24] border border-amber-400/40 shadow-[0_25px_60px_rgba(9,5,18,0.85)]" />

            <motion.div
              style={{ x: cutoutX }}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              className="relative z-10 w-full h-full flex items-end justify-center pointer-events-none"
            >
              <img
                src={hero.heroImage}
                alt={hero.name}
                className="w-[108%] max-w-none h-[108%] object-contain object-bottom drop-shadow-[0_20px_28px_rgba(0,0,0,0.75)] transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-translate-y-1"
              />
            </motion.div>

            <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1d1432]/90 backdrop-blur-md border border-purple-400/35 shadow-xl absolute -right-3 top-8 z-20 animate-chip-bob pointer-events-none">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="text-xs font-semibold text-purple-100">Python &bull; Django</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1d1432]/90 backdrop-blur-md border border-amber-400/35 shadow-xl absolute -left-4 bottom-12 z-20 animate-chip-bob-delayed pointer-events-none">
              <span className="h-2 w-2 rounded-full bg-purple-400" />
              <span className="text-xs font-semibold text-amber-100">React.js &bull; GenAI</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;