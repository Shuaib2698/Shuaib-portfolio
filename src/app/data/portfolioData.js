// src/app/data/portfolioData.js
export const portfolioData = {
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
      "Full Stack Developer with 6 months of professional experience, plus internships in backend development and AI/ML, building web applications and AI-integrated systems using Python, Django REST Framework, React.js, and MySQL. Skilled in REST API development, database design, JWT authentication, role-based access control, Generative AI, and end-to-end application development.",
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
      "Hi, I'm Shuaib — a Computer Science & Engineering graduate from RNS Institute of Technology, Bengaluru. I am a Full Stack Developer with 6 months of professional experience at Workbiz Pvt Ltd alongside backend and AI/ML internships at BDreamz Global Solutions and X-Ceincia Tech India. I specialize in building scalable web applications and AI-integrated systems using Python, Django REST Framework, React.js, and MySQL.",
    aboutImage: "/images/Hero_About.png",
    education: [
      "RNS Institute of Technology — B.E. in Computer Science and Engineering (May 2024) | CGPA: 7.20",
      "M S Polytechnic — Diploma in Computer Science (May 2021) | 80%",
    ],
    certifications: [
      "Full Stack Web Development - Infosys Springboard",
      "Full Stack Python Developer - Apptechnow Careers",
      "Data Science with GenAI - Besant Technology",
    ],
  },

  experiences: [
    {
      date: "May 2025 – Nov 2025",
      role: "Software Developer",
      company: "Workbiz Pvt Ltd, Bengaluru",
      details: [
        "Enhanced backend modules for attendance, leave, WFH, and shift management systems.",
        "Implemented validation logic for overlapping leaves, WFH requests, and attendance entries.",
        "Designed timezone-aware shift handling for accurate punch records across global teams.",
        "Added work reports and admin feedback features to improve workflow visibility.",
      ],
    },
    {
      date: "Apr 2026 – Sep 2026",
      role: "Software Developer Intern",
      company: "BDreamz Global Solutions Pvt Ltd, Bengaluru",
      details: [
        "Contributed to VeriSight, an AI/ML-based image authenticity application using Python to analyze uploaded images and identify real, manipulated, or AI-generated content.",
        "Implemented EXIF metadata analysis, downloadable verification reports, and user feedback for evaluating prediction accuracy.",
        "Worked on application logic, testing, debugging, and improving AI-driven image verification workflows.",
      ],
    },
    {
      date: "Aug 2024 – Apr 2025",
      role: "Python Developer Intern",
      company: "X-Ceincia Tech India Pvt Ltd, Bengaluru",
      details: [
        "Developed backend APIs for a job portal using Django REST Framework.",
        "Implemented JWT authentication, role-based access control, and email notifications.",
        "Improved admin dashboard workflows and backend functionality.",
      ],
    },
  ],

  projects: [
    {
      id: 1,
      title: "Dream Moto Works",
      description:
        "Full-stack employee management system built with Python, Django REST Framework, MySQL, and React.js featuring attendance, punch-in/out, leave/WFH, manual time entry, role-based dashboards for administrators, team leads, and employees, announcements, and REST APIs for authentication and validation.",
      image: "/images/projects/CMS.webp",
      tag: ["All", "Web"],
      gitUrl: "https://github.com/Shuaib2698/Companera_FE.git",
      previewUrl: "",
    },
    
    {
      id: 3,
      title: "VeriSight – AI Image Authenticity Detector",
      description:
        "AI/ML-based image authenticity application using Python to analyze uploaded images and identify real, manipulated, or AI-generated content, featuring EXIF metadata analysis, downloadable verification reports, and user feedback for evaluating prediction accuracy.",
      image: "/images/projects/portfolio-img.jpg",
      tag: ["All", "AI", "Web"],
      gitUrl: "https://github.com/Shuaib2698",
      previewUrl: "",
    },
    {
      id: 4,
      title: "Portfolio Website",
      description:
        "A responsive portfolio website built with pure HTML5, CSS3, and JavaScript. Features smooth animations, interactive elements, and a modern design including sections for projects, skills, and contact.",
      image: "/images/projects/portfolio-img.jpg",
      tag: ["All", "Web"],
      gitUrl: "https://github.com/Shuaib2698/Portfolio.git",
      previewUrl: "https://portfolio-git-main-shuaib2698s-projects.vercel.app/",
    },
    {
      id: 5,
      title: "Workforce Management System",
      description:
        "Full-stack employee management system built with Python, Django REST Framework, MySQL, and React.js featuring attendance, punch-in/out, leave/WFH, manual time entry, role-based dashboards for administrators, team leads, and employees, announcements, and REST APIs for authentication and validation.",
      image: "/images/projects/CMS.webp",
      tag: ["All", "Web"],
      gitUrl: "https://github.com/Shuaib2698/Companera_FE.git",
      previewUrl: "",
    },
    {
      id: 6,
      title: "Job-Portal",
      description:
        "Full-stack recruitment platform with job search, application tracking, and employer analytics. Built with Python, Django, React.js, and MySQL featuring email notifications and enhanced search functionality.",
      image: "/images/projects/jobp.jpg",
      tag: ["All", "Web"],
      gitUrl: "https://github.com/Shuaib2698/Job-portal_backend.git",
      previewUrl: "",
    },
    {
      id: 7,
      title: "Social Book",
      description:
        "Social media platform with user authentication, content sharing, and real-time messaging. Developed using Django MVT architecture with React frontend and role-based access control.",
      image: "/images/projects/social-media.jpg",
      tag: ["All", "Web"],
      gitUrl: "https://github.com/Shuaib2698/Social-Book-.git",
      previewUrl: "",
    },
  ],

  skills: {
    technicalSkills: {
      Languages: ["Python", "JavaScript", "TypeScript", "Java", "SQL", "C", "C++"],
      "Web & Backend": [
        "HTML5",
        "CSS3",
        "React.js",
        "Next.js",
        "Django REST Framework",
        "FastAPI",
        "Node.js",
        "Express.js",
        "REST API",
        "JWT Authentication",
        "Tailwind CSS",
      ],
      Databases: ["MySQL", "PostgreSQL", "MongoDB"],
      "AI / ML": ["LLMs", "Prompt Engineering", "Generative AI"],
      Analytics: ["Advanced Excel", "Tableau", "Power BI"],
      Tools: ["Git", "GitHub", "VS Code", "Postman", "Docker"],
    },
    professionalSkills: [
      { name: "Full Stack Python & Django REST", level: 88 },
      { name: "MERN & Next.js Stack", level: 85 },
      { name: "Frontend & Backend Development", level: 85 },
      { name: "Generative AI & Data Analytics", level: 80 },
    ],
    softSkills: [
      { name: "Problem Solving", level: 90 },
      { name: "Teamwork", level: 85 },
      { name: "Communication", level: 80 },
      { name: "Creativity", level: 95 },
    ],
  },

  contact: {
    title: "Let's Connect",
    description:
      "I'm actively looking for Full Stack Developer, Data Analytics, and Generative AI opportunities in Bengaluru or remotely. Feel free to reach out via the form below or connect with me on LinkedIn and GitHub.",
    emailPlaceholder: "you@example.com",
    subjectPlaceholder: "Opportunity / Project Inquiry",
    messagePlaceholder: "Write your message here...",
  },
};