export type TimelineEntry = {
  id: string;
  kind: "education" | "experience";
  year: string;
  range: string;
  title: string;
  org: string;
  location?: string;
  score?: { label: string; value: number; decimals?: number; suffix?: string };
  highlight?: string;
  points?: string[];
  tags?: string[];
};

// Oldest -> newest. Cards alternate left/right automatically.
export const timeline: TimelineEntry[] = [
  // {
  //   "id": "class-10",
  //   "kind": "education",
  //   "year": "2019",
  //   "range": "2018 — 2019",
  //   "title": "X Standard",
  //   "org": "R.A.N Public School",
  //   "score": {
  //     "label": "Percentage",
  //     "value": 92,
  //     "suffix": "%"
  //   }
  // },
  {
    id: "class-12",
    kind: "education",
    year: "2021",
    range: "2020 — 2021",
    title: "XII Standard",
    org: "R.A.N Public School",
    score: {
      label: "Percentage",
      value: 90,
      suffix: "%",
    },
  },
  {
    id: "chitkara",
    kind: "education",
    year: "2021",
    range: "2021 — 2025",
    title: "B.E. Computer Science",
    org: "Chitkara University",
    score: {
      label: "CGPA",
      value: 8.66,
      decimals: 2,
    },
    points: [
      "Organised hackathons with 1,000+ total participants.",
      "Served as Class Representative.",
    ],
  },
  {
    id: "pisoft",
    kind: "experience",
    year: "2025",
    range: "Jan — Jun 2025",
    title: "Junior Software Developer",
    org: "Pisoft Informatics Pvt. Ltd.",
    location: "Mohali",
    points: [
      "Built features for a React dashboard with REST APIs.",
      "Improved responsiveness using Tailwind CSS.",
    ],
    tags: ["React", "Tailwind CSS", "REST APIs"],
  },
  {
    id: "interactive-intern",
    kind: "experience",
    year: "2026",
    range: "Feb — Aug 2026",
    title: "Software Development Engineer Intern",
    org: "Interactive Studio",
    location: "Bangalore",
    points: [
      "Built React components, API endpoints and database integrations.",
      "Implemented animated UI sections; converted to full-time.",
    ],
    tags: ["React", "APIs", "Animation"],
  },
  {
    id: "interactive-fde",
    kind: "experience",
    year: "2026",
    range: "Sep — Dec 2026",
    title: "Forward Deployed Engineer",
    org: "Interactive Studio",
    location: "Bangalore",
    highlight: "Full-time",
    points: [
      "Delivered client websites and web apps from requirements to deployment.",
      "Built backend services and REST APIs.",
      "Maintained a global camera brand's India Shopify store.",
    ],
    tags: ["Next.js", "Node.js", "Shopify"],
  },
];
