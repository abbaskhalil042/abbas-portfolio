/**
 * Single source of truth for personal content.
 * Everything here is taken from the résumé (Nov 2026) — keep it factual.
 */

export const site = {
  name: "Abbas Khalil",
  role: "Full-Stack Developer",
  location: "Gurugram, India",
  timezone: "Asia/Kolkata",
  email: "khalilabbas389@gmail.com",
  resume: "/abbas-khalil-resume.pdf",
  description:
    "Abbas Khalil is a full-stack developer in Gurugram, India. Frontend Developer at Ekaleido building React and Next.js interfaces for AI products, with Node.js, Python and Generative AI (LangChain, RAG) on the back end. Top 250 of 10,000+ in Build What Moves India 2026.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
} as const;

export const socials = [
  { label: "GitHub", handle: "abbaskhalil042", href: "https://github.com/abbaskhalil042" },
  { label: "LinkedIn", handle: "abbas-khalil042", href: "https://www.linkedin.com/in/abbas-khalil042/" },
  { label: "X / Twitter", handle: "@abbas_042", href: "https://x.com/abbas_042" },
] as const;

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
] as const;

export type Role = {
  company: string;
  title: string;
  period: string;
  location: string;
  summary: string;
  points: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    company: "Ekaleido",
    title: "Frontend Developer",
    period: "2025 - Present",
    location: "Gurugram",
    summary:
      "Building the product interfaces for an AI ad-creative platform: content generation, creative analytics and templates.",
    points: [
      "Develop and maintain production web applications in React, Next.js, TypeScript and Tailwind CSS.",
      "Build reusable components and interactive features for AI-powered ad content generation, creative analytics and templates.",
      "Integrate REST APIs into dashboards and data visualisations, with search, filtering and responsive layouts.",
      "Improve performance through caching, code splitting, lazy loading and render optimisation.",
      "Work alongside backend engineers and designers to take features from spec to production.",
    ],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "REST"],
  },
  {
    company: "CodeBucket Solution Ltd",
    title: "Trainee Full-Stack Developer",
    period: "Dec 2023",
    location: "Patna",
    summary: "Hands-on MERN-stack training on team web projects.",
    points: [
      "Applied React, Node.js and MongoDB on web development projects in a team setting.",
      "Implemented JWT authentication and built RESTful APIs with Express.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
  },
];

export const education = [
  {
    degree: "Master of Computer Applications",
    school: "Chandigarh University",
    period: "2024 - 2026",
    note: "CGPA 8.70",
  },
  {
    degree: "Bachelor of Computer Applications",
    school: "International School of Management, Patna",
    period: "2021 - 2024",
    note: "CGPA 8.12",
  },
] as const;

export const achievement = {
  title: "Build What Moves India Hackathon 2026",
  rank: "Top 250",
  of: "10,000+",
  note: "Placed in the top 2.5% of participants nationwide in a software and innovation hackathon.",
} as const;

export const capabilities = [
  {
    title: "Interface",
    blurb: "Production React and Next.js: component systems, data-heavy dashboards, and motion that explains rather than decorates.",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Redux Toolkit", "Framer Motion", "HTML & CSS"],
  },
  {
    title: "Server",
    blurb: "APIs with clear layers (routes, controllers, services) and authentication done on the server.",
    items: ["Node.js", "Express", "Python", "FastAPI", "REST APIs", "JWT auth"],
  },
  {
    title: "Data",
    blurb: "Modelling documents and relations, and keeping queries fast with the right indexes.",
    items: ["MongoDB", "PostgreSQL", "Redis", "Query optimisation", "Indexing"],
  },
  {
    title: "Generative AI",
    blurb: "Wiring LLMs into real products: document loaders, prompts, retrieval and structured output.",
    items: ["LangChain", "RAG", "Vector databases", "Embeddings", "LLM APIs"],
  },
  {
    title: "Delivery",
    blurb: "Shipping it: containers, pipelines and cloud storage.",
    items: ["Docker", "Docker Compose", "CI/CD", "AWS S3", "Git & GitHub", "Postman"],
  },
] as const;
