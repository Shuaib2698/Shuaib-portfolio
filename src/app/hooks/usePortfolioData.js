// src/app/hooks/usePortfolioData.js
"use client";
import { useState, useEffect } from "react";
import { portfolioData } from "../data/portfolioData";

const FALLBACK_DATA = {
  hero: {
    badge: "Available for Full Stack & Generative AI Roles",
    name: "Shaik Shuaib Ahmed",
    titles: [
      "Full Stack Developer | Generative AI",
      "Python & Django REST Engineer",
      "React.js & Backend Developer",
      "Generative AI & LLM Builder",
    ],
    description:
      "Full Stack Developer with 6 months of professional experience, plus internships in backend development and AI/ML, building web applications and AI-integrated systems using Python, Django REST Framework, React.js, and MySQL.",
    resumeUrl: "/Shaik_Shuaib_Ahmed_Resume.pdf",
    heroImage: "/images/Hero_section.png",
    socialLinks: {
      github: "https://github.com/Shuaib2698",
      linkedin: "https://www.linkedin.com/in/shaik-shuaib-ahmed-b01459128",
      instagram: "https://www.instagram.com/shuaib9845",
      facebook: "https://www.facebook.com/profile.php?id=100007007058045",
    },
  },
  achievements: [
    { metric: "Projects Built", value: 7, postfix: "+" },
    { metric: "Industry Roles", value: 3, postfix: "" },
    { metric: "Certifications", value: 3, postfix: "" },
    { metric: "B.E. CGPA", value: 7, postfix: ".20" },
  ],
  about: {
    description:
      "Hi, I'm Shuaib — a Computer Science & Engineering graduate from RNS Institute of Technology, Bengaluru.",
    aboutImage: "/images/Hero_About.jpeg",
    education: [
      "RNS Institute of Technology — B.E. in Computer Science and Engineering (May 2024) | CGPA: 7.20",
      "M S Polytechnic — Diploma in Computer Science (May 2021) | 80%",
    ],
    certifications: [
      "Full Stack Web Development from Infosys Springboard",
      "Full Stack Python Developer from Apptechnow Careers",
      "Data Science with GenAI from Besant Technology",
    ],
  },
  experiences: [],
  projects: [],
  skills: {
    technicalSkills: {},
    professionalSkills: [],
    softSkills: [],
  },
  contact: {
    title: "Let's Connect",
    description:
      "Feel free to reach out via the form below or connect with me on LinkedIn and GitHub.",
    emailPlaceholder: "you@example.com",
    subjectPlaceholder: "Opportunity / Project Inquiry",
    messagePlaceholder: "Write your message here...",
  },
};

export function usePortfolioData() {
  const [data, setData] = useState(() => portfolioData || FALLBACK_DATA);

  useEffect(() => {
    fetch("/api/portfolio", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((remote) => {
        if (remote) {
          setData((prev) => ({
            ...prev,
            ...remote,
            hero: { ...prev.hero, ...(remote.hero || {}) },
            about: { ...prev.about, ...(remote.about || {}) },
            skills: { ...prev.skills, ...(remote.skills || {}) },
            contact: { ...prev.contact, ...(remote.contact || {}) },
          }));
        }
      })
      .catch((err) => console.error("Failed to fetch portfolio data:", err));
  }, []);

  return data;
}