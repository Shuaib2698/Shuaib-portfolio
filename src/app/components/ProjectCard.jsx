"use client";
import React, { useState } from "react";
import {
  CodeBracketIcon,
  EyeIcon,
  InformationCircleIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

const ProjectCard = ({ imgUrl, title, description, gitUrl, previewUrl, tags = [] }) => {
  const [showDesc, setShowDesc] = useState(false);
  const hasLiveLink = Boolean(previewUrl && previewUrl.trim());

  return (
    <div
      onClick={() => setShowDesc((prev) => !prev)}
      className="project-card-hover rounded-2xl overflow-hidden border border-purple-400/20 bg-[#19112b]/90 flex flex-col h-full group relative cursor-pointer select-none"
    >
      {/* Image + Transparent Slide-Up Description Overlay */}
      <div className="h-64 sm:h-72 relative overflow-hidden bg-[#130d1f]">
        <img
          src={imgUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Subtle gradient at bottom when closed */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#19112b] to-transparent pointer-events-none" />

        {/* Mobile / Corner Touch Toggle Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setShowDesc((prev) => !prev);
          }}
          aria-label={showDesc ? "Hide project description" : "Show project description"}
          className="md:hidden absolute top-3 right-3 z-30 px-3 py-1.5 rounded-full bg-[#130d1f]/80 backdrop-blur-md border border-amber-400/40 text-amber-300 text-xs font-semibold flex items-center gap-1 shadow-lg"
        >
          {showDesc ? (
            <>
              <XMarkIcon className="h-4 w-4" /> Close
            </>
          ) : (
            <>
              <InformationCircleIcon className="h-4 w-4" /> Details
            </>
          )}
        </button>

        {/* Transparent Glassmorphic Description Drawer (Slides up on Hover or Corner Touch) */}
        <div
          className={`absolute inset-0 z-20 p-5 flex flex-col justify-between bg-[#130d1f]/75 backdrop-blur-md border-b border-amber-400/25 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            showDesc
              ? "translate-y-0 opacity-100"
              : "translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
          }`}
        >
          <div className="overflow-y-auto pr-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[rgb(var(--primary-color))]">
              Project Overview
            </span>
            <p className="text-purple-50/95 text-xs sm:text-sm leading-relaxed mt-2">
              {description}
            </p>
          </div>

          {(hasLiveLink || gitUrl) && (
            <div className="pt-3 border-t border-purple-400/20 flex items-center justify-end gap-2.5">
              {hasLiveLink && (
                <a
                  href={previewUrl.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-purple-600/80 border border-purple-400/40 text-white text-xs font-bold hover:bg-purple-500 transition-all shadow-md"
                >
                  <EyeIcon className="h-4 w-4" />
                  Live Demo
                </a>
              )}

              {gitUrl && (
                <a
                  href={gitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[rgb(var(--primary-color))] text-[#130d1f] text-xs font-bold hover:brightness-110 transition-all shadow-md"
                >
                  <CodeBracketIcon className="h-4 w-4" />
                  View on GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Card Footer: Tags, Title & Direct Action Icons */}
      <div className="p-5 flex items-center justify-between gap-4 bg-[#19112b]">
        <div>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {tags
              .filter((t) => t !== "All")
              .map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[rgba(var(--primary-color),0.14)] text-[rgb(var(--primary-color))]"
                >
                  {t}
                </span>
              ))}
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[rgb(var(--primary-color))] transition-colors">
            {title}
          </h3>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {hasLiveLink && (
            <a
              href={previewUrl.trim()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              title="View Live Project"
              aria-label={`View ${title} live`}
              className="h-11 w-11 rounded-full border border-purple-400/30 bg-purple-950/50 text-purple-100 hover:border-purple-400 hover:bg-purple-500 hover:text-white flex items-center justify-center transition-all duration-300"
            >
              <EyeIcon className="h-5 w-5" />
            </a>
          )}

          {gitUrl && (
            <a
              href={gitUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              title="Open GitHub Repository"
              aria-label={`Open ${title} on GitHub`}
              className="h-11 w-11 rounded-full border border-purple-400/30 bg-purple-950/50 text-purple-100 hover:border-[rgb(var(--primary-color))] hover:bg-[rgb(var(--primary-color))] hover:text-[#130d1f] flex items-center justify-center transition-all duration-300"
            >
              <CodeBracketIcon className="h-5 w-5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
