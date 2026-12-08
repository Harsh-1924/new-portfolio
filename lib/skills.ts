export type Family =
  | "Languages"
  | "Frontend"
  | "Backend & Databases"
  | "E-commerce & CMS"
  | "AI-Assisted Dev"
  | "Tools";

export type Skill = {
  name: string;
  family: Family;
  icon?: string; // simple-icons slug
};

export const FAMILIES: Family[] = [
  "Languages",
  "Frontend",
  "Backend & Databases",
  "E-commerce & CMS",
  "AI-Assisted Dev",
  "Tools",
];

export const SKILLS: Skill[] = [
  { name: "JavaScript", family: "Languages", icon: "javascript" },
  { name: "TypeScript", family: "Languages", icon: "typescript" },
  { name: "Python", family: "Languages", icon: "python" },
  { name: "SQL", family: "Languages" },
  { name: "HTML5", family: "Languages", icon: "html5" },
  { name: "CSS3", family: "Languages", icon: "css" },
  { name: "React", family: "Frontend", icon: "react" },
  { name: "Next.js", family: "Frontend", icon: "nextdotjs" },
  { name: "Tailwind CSS", family: "Frontend", icon: "tailwindcss" },
  { name: "GSAP", family: "Frontend", icon: "gsap" },
  { name: "Framer Motion", family: "Frontend", icon: "framer" },
  { name: "Node.js", family: "Backend & Databases", icon: "nodedotjs" },
  { name: "Express.js", family: "Backend & Databases", icon: "express" },
  { name: "REST APIs", family: "Backend & Databases" },
  { name: "JWT", family: "Backend & Databases", icon: "jsonwebtokens" },
  { name: "MongoDB", family: "Backend & Databases", icon: "mongodb" },
  { name: "MySQL", family: "Backend & Databases", icon: "mysql" },
  { name: "Shopify", family: "E-commerce & CMS", icon: "shopify" },
  { name: "Liquid", family: "E-commerce & CMS" },
  { name: "Strapi", family: "E-commerce & CMS", icon: "strapi" },
  { name: "Claude Code", family: "AI-Assisted Dev", icon: "claude" },
  { name: "Cursor", family: "AI-Assisted Dev", icon: "cursor" },
  { name: "GitHub Copilot", family: "AI-Assisted Dev", icon: "githubcopilot" },
  { name: "Prompt Writing", family: "AI-Assisted Dev" },
  { name: "Git", family: "Tools", icon: "git" },
  { name: "GitHub", family: "Tools", icon: "github" },
  { name: "Docker", family: "Tools", icon: "docker" },
  { name: "Backlog", family: "Tools" },
  { name: "Agile / Scrum", family: "Tools" },
];
