"use client";
import React from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import { FiCode, FiAward, FiBookOpen } from "react-icons/fi";
import { usePortfolioData } from "../hooks/usePortfolioData";

const AboutSection = () => {
  const { about } = usePortfolioData();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 22,
  });

  const spotlight = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(245, 158, 11, 0.28), rgba(168, 85, 247, 0.12) 45%, transparent 72%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    mouseX.set(relX - 0.5);
    mouseY.set(relY - 0.5);
    glareX.set(relX * 100);
    glareY.set(relY * 100);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  return (
    <section className="text-purple-50" id="about">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-12 px-6 sm:px-10 lg:px-14 section-box relative overflow-hidden">
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[rgba(var(--secondary-color),0.14)] blur-3xl" />

        <div className="lg:col-span-5 flex justify-center" style={{ perspective: 1100 }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY }}
            className="relative w-full max-w-[330px] h-[460px] group"
          >
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-amber-500/30 via-purple-500/30 to-fuchsia-500/20 blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="relative w-full h-full rounded-[1.75rem] p-[2.5px] overflow-hidden shadow-[0_25px_60px_rgba(9,5,18,0.85)]">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-60%] bg-[conic-gradient(from_0deg,#f59e0b_0deg,#a855f7_120deg,transparent_200deg,#f59e0b_360deg)]"
              />

              <div className="relative w-full h-full rounded-[1.6rem] overflow-hidden bg-[#19112b]">
                <img
                  src={about.aboutImage}
                  alt="About Shaik Shuaib Ahmed"
                  className="w-full h-full object-cover object-top scale-[1.15] transition-transform duration-700 ease-out group-hover:scale-[1.21]"
                />

                <motion.div
                  style={{ background: spotlight }}
                  className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-[#1d1432]/90 backdrop-blur-md border border-amber-400/35 shadow-xl absolute -right-4 bottom-6 pointer-events-none transition-transform duration-300 group-hover:-translate-y-1 z-20">
              <span className="p-1.5 rounded-lg bg-amber-400/15 text-amber-400">
                <FiCode size={15} />
              </span>
              <div>
                <p className="text-[11px] font-bold text-white leading-none">Full-Stack &amp; AI</p>
                <p className="text-[10px] text-purple-200/70 mt-0.5">B.E. CSE &bull; RNSIT</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-7 text-left flex flex-col justify-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[rgb(var(--primary-color))] mb-2">
            Background
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            About <span className="text-[rgb(var(--primary-color))]">Me</span>
          </h2>
          <p className="text-sm sm:text-base text-purple-200/80 leading-relaxed mb-7">
            {about.description}
          </p>

          <div className="space-y-6 border-t border-purple-400/15 pt-6">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[rgb(var(--primary-color))] flex items-center gap-2 mb-3">
                <FiBookOpen size={15} /> Education
              </h3>
              <ul className="space-y-2.5">
                {(about.education || []).map((edu, index) => (
                  <li
                    key={index}
                    className="p-3.5 rounded-xl bg-[#19112b]/80 border border-purple-400/15 border-l-2 border-l-[rgb(var(--primary-color))] text-purple-100 text-sm leading-relaxed"
                  >
                    {edu}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[rgb(var(--primary-color))] flex items-center gap-2 mb-3">
                <FiAward size={15} /> Certifications
              </h3>
              <ul className="space-y-2.5">
                {(about.certifications || []).map((cert, index) => (
                  <li
                    key={index}
                    className="p-3.5 rounded-xl bg-[#19112b]/80 border border-purple-400/15 border-l-2 border-l-[rgb(var(--secondary-color))] text-purple-100 text-sm leading-relaxed"
                  >
                    {typeof cert === "string" ? cert : cert.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;