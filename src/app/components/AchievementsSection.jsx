"use client";
import React from "react";
import dynamic from "next/dynamic";
import { portfolioData } from "../data/portfolioData";

const AnimatedNumbers = dynamic(() => import("react-animated-numbers"), {
  ssr: false,
});

const AchievementsSection = () => {
  return (
    <section aria-label="Key Metrics">
      <div className="section-box py-8 px-6 sm:px-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {portfolioData.achievements.map((achievement, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center text-center p-4 rounded-xl bg-white/[0.02] border border-white/5"
          >
            <h2 className="text-white text-3xl sm:text-4xl font-extrabold flex items-center">
              <AnimatedNumbers
                includeComma
                animateToNumber={Number(achievement.value)}
                locale="en-US"
                className="text-white text-3xl sm:text-4xl font-extrabold"
                configs={(_, i) => ({
                  mass: 1,
                  friction: 100,
                  tensions: 140 * (i + 1),
                })}
              />
              {achievement.postfix && (
                <span className="text-[rgb(var(--primary-color))] ml-0.5">
                  {achievement.postfix}
                </span>
              )}
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm font-medium uppercase tracking-wider mt-2">
              {achievement.metric}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AchievementsSection;