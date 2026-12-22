"use client";
import React, { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView } from "framer-motion";
import { usePortfolioData } from "../hooks/usePortfolioData";

const ProjectsSection = () => {
  const { projects } = usePortfolioData();
  const [tag, setTag] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const filteredProjects = (projects || []).filter((project) =>
    (project.tag || ["All"]).includes(tag)
  );

  const cardVariants = {
    initial: { y: 30, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <section id="projects" className="section-box py-12 px-6 sm:px-10 lg:px-14">
      <div className="text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-[rgb(var(--primary-color))]">
          Portfolio
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-6">
          Featured <span className="text-[rgb(var(--primary-color))]">Projects</span>
        </h2>
      </div>

      <div className="text-white flex flex-row flex-wrap justify-center items-center gap-3 pb-10">
        {["All", "Web", "AI"].map((category) => (
          <ProjectTag
            key={category}
            onClick={setTag}
            name={category}
            isSelected={tag === category}
          />
        ))}
      </div>

      <ul ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project, index) => (
          <motion.li
            key={project.id || index}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.35, delay: index * 0.15 }}
          >
            <ProjectCard
              title={project.title}
              description={project.description}
              imgUrl={project.image}
              gitUrl={project.gitUrl}
              previewUrl={project.previewUrl}
              tags={project.tag}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;