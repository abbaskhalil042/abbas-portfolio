import {
  siAmazons3,
  siAmazonwebservices,
  siHuggingface,
  siOpenai,
  siCss3,
  siDocker,
  siExpress,
  siFastapi,
  siFramer,
  siGit,
  siGithub,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siLangchain,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siRedis,
  siRedux,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

/** A logo, or a text mark (`text`) when no official icon is available. */
export type TechMark = Pick<SimpleIcon, "title" | "hex" | "path"> & { text?: string };
export type Tech = { name: string; icon: TechMark };

/** Groq has no icon in Simple Icons, so it gets a plain text mark in its brand orange. */
const groq: TechMark = { title: "Groq", hex: "F55036", path: "", text: "groq" };

const t = (name: string, icon: TechMark): Tech => ({ name, icon });

/** Tools from the résumé, grouped. Logos via Simple Icons (CC0). */
export const stackGroups: { title: string; blurb: string; tools: Tech[]; extra?: string[] }[] = [
  {
    title: "Frontend",
    blurb: "Production React and Next.js: component systems, data-heavy dashboards and motion.",
    tools: [
      t("React", siReact),
      t("Next.js", siNextdotjs),
      t("TypeScript", siTypescript),
      t("JavaScript", siJavascript),
      t("Tailwind CSS", siTailwindcss),
      t("Redux Toolkit", siRedux),
      t("Framer Motion", siFramer),
      t("HTML", siHtml5),
      t("CSS", siCss3),
    ],
  },
  {
    title: "Backend",
    blurb: "APIs with clear layers (routes, controllers, services) and authentication on the server.",
    tools: [t("Node.js", siNodedotjs), t("Express", siExpress), t("Python", siPython), t("FastAPI", siFastapi)],
    extra: ["REST APIs", "JWT auth"],
  },
  {
    title: "Data",
    blurb: "Modelling documents and relations, and keeping queries fast with the right indexes.",
    tools: [t("MongoDB", siMongodb), t("PostgreSQL", siPostgresql), t("Redis", siRedis)],
    extra: ["Query optimisation", "Indexing"],
  },
  {
    title: "Generative AI",
    blurb: "Wiring LLMs into real products: document loaders, prompts, retrieval and structured output.",
    tools: [t("OpenAI", siOpenai), t("LangChain", siLangchain), t("Hugging Face", siHuggingface), t("Groq", groq), t("Gemini", siGooglegemini)],
    extra: ["RAG", "Vector databases", "Embeddings", "LLM APIs"],
  },
  {
    title: "Delivery",
    blurb: "Shipping it: containers, pipelines and cloud storage.",
    tools: [t("Docker", siDocker), t("Git", siGit), t("GitHub", siGithub), t("Postman", siPostman), t("AWS", siAmazonwebservices), t("AWS S3", siAmazons3)],
    extra: ["Docker Compose", "CI/CD"],
  },
];

export const allTech = stackGroups.flatMap((g) => g.tools);

export const heroTech = {
  react: t("React", siReact),
  next: t("Next.js", siNextdotjs),
  ts: t("TypeScript", siTypescript),
  node: t("Node.js", siNodedotjs),
  mongo: t("MongoDB", siMongodb),
  tailwind: t("Tailwind CSS", siTailwindcss),
  python: t("Python", siPython),
  langchain: t("LangChain", siLangchain),
  docker: t("Docker", siDocker),
};
