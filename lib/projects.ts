export type Project = {
  id: string;
  tag: string;
  title: string;
  description: string;
  bullets: string[];
  stack: string[];
  github: string;
  visual: "lms" | "guard";
};

// The first project opens by default.
export const PROJECTS: Project[] = [
  {
    id: "crawler-guard",
    tag: "AI Security · SaaS",
    title: "Crawler Guard AI",
    description:
      "AI-powered bot detection and website security SaaS that scores traffic risk from 0 to 100.",
    bullets: [
      "Anomaly detection",
      "Rotatable API keys",
      "IP policies and rate limiting",
      "Gemini investigation agent",
    ],
    stack: ["TypeScript", "Next.js", "Fastify", "PostgreSQL", "Python"],
    github: "https://github.com/Harsh-1924", // replace with the repo link
    visual: "guard",
  },
  {
    id: "sneak-smart",
    tag: "Education · Full Stack",
    title: "Sneak Smart LMS",
    description:
      "Course-learning platform with admin-approved enrollment, lesson videos and progress tracking.",
    bullets: [
      "Saved notes",
      "Code snippet runner",
      "Course discussions",
      "JWT authentication",
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
    github: "https://github.com/Harsh-1924", // replace with the repo link
    visual: "lms",
  },
];
