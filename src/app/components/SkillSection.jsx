"use client";
import React, { useEffect, useState } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { usePortfolioData } from "../hooks/usePortfolioData";

const SkillSection = () => {
  const { skills } = usePortfolioData();
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(true);
  }, []);

  return (
    <section id="skills" className="py-4">
      <div className="text-center mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-[rgb(var(--primary-color))]">
          Capabilities
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
          Technical &amp; <span className="text-[rgb(var(--primary-color))]">Core Skills</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="section-box p-6 sm:p-8">
          <h3 className="text-xl font-bold mb-6 text-[rgb(var(--primary-color))]">
            Tech Stack
          </h3>

          <div className="space-y-6">
            {Object.entries(skills.technicalSkills || {}).map(([category, items]) => (
              <div key={category}>
                <h4 className="text-sm uppercase tracking-wider font-semibold mb-3 text-purple-300/70">
                  {category}
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {items.map((skill, index) => (
                    <span
                      key={index}
                      className="skill-item-hover px-3.5 py-1.5 text-sm font-medium bg-[rgba(245,158,11,0.09)] rounded-lg text-purple-50 border border-[rgba(245,158,11,0.28)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="section-box p-6 sm:p-8">
          <h3 className="text-xl font-bold mb-6 text-[rgb(var(--primary-color))]">
            Core Strengths
          </h3>

          <div className="grid grid-cols-2 gap-6">
            {(skills.professionalSkills || []).map((skill, index) => (
              <div
                key={index}
                className="flex flex-col items-center p-3 rounded-xl bg-[#19112b]/70 border border-purple-400/15"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 mb-3">
                  <CircularProgressbar
                    value={animated ? skill.level : 0}
                    text={`${skill.level}%`}
                    styles={buildStyles({
                      pathColor: "#f59e0b",
                      textColor: "#fbbf24",
                      trailColor: "rgba(168, 85, 247, 0.18)",
                      textSize: "18px",
                      pathTransition: animated ? "stroke-dashoffset 1s ease 0.3s" : "none",
                    })}
                  />
                </div>
                <span className="text-xs sm:text-sm font-medium text-purple-100 text-center">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>

          <h3 className="text-xl font-bold mb-5 text-[rgb(var(--primary-color))] mt-8">
            Professional Attributes
          </h3>

          <div className="space-y-4">
            {(skills.softSkills || []).map((skill, index) => (
              <div key={index}>
                <div className="flex justify-between mb-1.5">
                  <span className="text-purple-100 text-sm font-medium">{skill.name}</span>
                  <span className="text-[rgb(var(--primary-color))] text-sm font-semibold">
                    {skill.level}%
                  </span>
                </div>
                <div className="w-full bg-purple-950/80 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-[rgb(var(--primary-color))] to-[rgb(var(--secondary-color))] transition-all duration-1000 ease-out"
                    style={{
                      width: animated ? `${skill.level}%` : "0%",
                      transitionDelay: `${index * 100}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillSection;