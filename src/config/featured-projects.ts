export type PortfolioProject = {
  name: string;
  type: string;
  description: string;
  technologies: string[];
  source?: string;
  demo?: string;
};

export const FEATURED_PROJECTS: PortfolioProject[] = [
  {
    name: "Dev Automation Platform",
    type: "Personal Project",
    description: "Full-stack developer automation platform with API monitoring, asynchronous jobs, and service integrations.",
    technologies: ["React", "Node.js", "Redis", "BullMQ"],
    source: "https://github.com/hereisben/dev-automation-platform",
    demo: "https://dev-automation-platform.vercel.app/",
  },
  {
    name: "Social Media DBMS",
    type: "Team Academic Project",
    description: "Collaborative database-driven social application with a relational schema, REST APIs, and React frontend.",
    technologies: ["React", "Express", "PostgreSQL"],
    source: "https://github.com/hereisben/social-media-dbms",
    demo: "https://socialdb.site/",
  },
  {
    name: "BenNotes",
    type: "Personal Project",
    description: "Personal productivity application exploring MERN architecture and authentication.",
    technologies: ["React", "Express", "MongoDB"],
    source: "https://github.com/hereisben/ben-mern-stack-notes-app",
    demo: "https://ben-notes-app.onrender.com/",
  },
  {
    name: "Procedural Jersey Generator",
    type: "Individual Academic Project",
    description: "A miniature compiler that turns a custom declarative language into rendered SVG soccer jerseys.",
    technologies: ["Python", "Flask", "SVG"],
    source: "https://github.com/hereisben/procedural-jersey-generator",
    demo: "https://procedural-jersey-generator.onrender.com/",
  },
  {
    name: "Job Application Tracker",
    type: "Team Academic Project",
    description: "Collaborative application tracking system with Gmail integration and application management.",
    technologies: ["React", "Node.js", "MongoDB"],
    source: "https://github.com/mmabraham2005/job_application_tracker",
    demo: "https://myjobtracker.space/",
  },
  {
    name: "Professional Portfolio",
    type: "Personal Project",
    description: "Personal portfolio website with responsive design, project showcases, and server-side contact integration.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    source: "https://github.com/hereisben/portfolio",
    demo: "https://www.hereisben.dev/",
  },
];


export const ADDITIONAL_PROJECTS: PortfolioProject[] = [
  {
    name: "IDX Property Search",
    type: "Internship Project",
    description: "Full-stack property search application with filtering, pagination, database integration, and image gallery functionality.",
    technologies: ["React", "Node.js", "Express", "MySQL"],
    demo: "https://idx-property-search-bennguyen.vercel.app/",
  },
  {
    name: "Bouncy Quest",
    type: "Team Academic Project",
    description: "2D platformer game featuring gameplay programming, UI, sound integration, and WebGL deployment.",
    technologies: ["Unity", "C#", "WebGL"],
    source: "https://github.com/hereisben/bouncy-quest",
    demo: "https://hereisben.itch.io/bouncy-quest-v1-3",
  },
  {
    name: "The Network Self",
    type: "Individual Academic Project",
    description: "Interactive shared digital plant experience built around real-time presence and communication.",
    technologies: ["JavaScript", "Socket.IO", "HTML5 Canvas"],
    source: "https://github.com/hereisben/the-network-self",
    demo: "https://the-network-self.onrender.com/",
  },
  {
    name: "Messi's Career Journey",
    type: "Individual Academic Project",
    description: "Interactive multimedia net art experience presenting selected milestones from Lionel Messi's career.",
    technologies: ["HTML", "CSS", "JavaScript"],
    source: "https://github.com/hereisben/net-art-project",
    demo: "https://hereisben.github.io/net-art-project/",
  },
];

export const ALL_PROJECTS = [
  ...FEATURED_PROJECTS,
  ...ADDITIONAL_PROJECTS,
];
