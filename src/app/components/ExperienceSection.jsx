"use client";
import React from "react";
import { usePortfolioData } from "../hooks/usePortfolioData";

const ExperienceSection = () => {
  const { experiences } = usePortfolioData();

  return (
    <section id="experience" className="py-6">
      <div className="text-center mb-14">
        <span className="text-xs font-bold uppercase tracking-widest text-[rgb(var(--primary-color))]">
          Career Path
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
          Professional <span className="text-[rgb(var(--primary-color))]">Experience</span>
        </h2>
      </div>

      <div className="max-w-5xl mx-auto relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[rgb(var(--primary-color))] via-purple-500/40 to-transparent md:-translate-x-1/2" />

        <div className="space-y-10">
          {(experiences || []).map((exp, idx) => (
            <div
              key={idx}
              className={`relative flex flex-col md:flex-row ${
                idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } items-start md:items-center w-full`}
            >
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 mt-6 md:mt-0 z-10">
                <div className="w-4 h-4 rounded-full bg-[rgb(var(--primary-color))] ring-4 ring-[#130d1f] shadow-[0_0_15px_rgb(var(--primary-color))]" />
              </div>

              <div className="hidden md:block md:w-1/2" />

              <div
                className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                  idx % 2 === 0 ? "md:pl-10" : "md:pr-10"
                }`}
              >
                <div className="section-box p-6 sm:p-7 hover:-translate-y-1 transition-all duration-300">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[rgba(var(--primary-color),0.12)] text-[rgb(var(--primary-color))] border border-[rgba(var(--primary-color),0.25)] mb-3">
                    {exp.date}
                  </span>
                  <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                  <h4 className="text-sm font-medium text-purple-200/70 mt-1 mb-4">
                    {exp.company}
                  </h4>
                  <ul className="space-y-2.5">
                    {(exp.details || []).map((item, i) => (
                      <li
                        key={i}
                        className="text-sm text-purple-100/90 leading-relaxed relative pl-5 before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-[rgb(var(--primary-color))]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;