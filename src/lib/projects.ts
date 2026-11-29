import type { StaticImageData } from "next/image";

import brieflyHero from "@/assets/work/briefly-hero.jpg";
import brieflyAuth from "@/assets/work/briefly-auth.jpg";
import photextHero from "@/assets/work/photext-hero.jpg";
import photextFlow from "@/assets/work/photext-flow.jpg";
import photextMobile from "@/assets/work/photext-mobile.jpg";

/**
 * Case-study content. Technical details are taken from each project's
 * public source code on GitHub; nothing here is invented — there are no
 * usage metrics because none were measured.
 */

export type Step = { title: string; body: string };
export type Decision = { title: string; body: string };
export type Shot = { src: StaticImageData; alt: string; caption: string; frame?: "desktop" | "mobile" };

export type Project = {
  slug: string;
  index: string;
  name: string;
  kind: string;
  year: string;
  timeline: string;
  role: string;
  tagline: string;
  summary: string;
  stack: string[];
  links: { live?: string; code: string };
  cover?: StaticImageData;
  coverAlt?: string;
  problem: string[];
  built: string[];
  pipelineTitle: string;
  pipeline: Step[];
  decisions: Decision[];
  shots: Shot[];
  outcome: string[];
};

export const projects: Project[] = [
  {
    slug: "briefly",
    index: "01",
    name: "Briefly",
    kind: "AI PDF summariser",
    year: "2025",
    timeline: "Apr - May 2025",
    role: "Solo: product design, frontend, API",
    tagline: "Long documents, reduced to what matters.",
    summary:
      "Upload a PDF and get back a sectioned, skimmable summary, saved to a personal history, metered by credits, with paid plans for more.",
    stack: ["Next.js 15", "React 19", "TypeScript", "Express 5", "MongoDB", "LangChain", "Gemini 2.0 Flash", "Razorpay"],
    links: {
      live: "https://briefly-beryl.vercel.app/",
      code: "https://github.com/abbaskhalil042/briefly",
    },
    cover: brieflyHero,
    coverAlt: "Briefly landing page: a dark hero reading “Instantly Summarize Any PDF with Briefly” beside an illustration of documents orbiting a laptop.",
    problem: [
      "Reports, lecture notes and papers are slow to read when you only need the key points. Generic chat tools can summarise a document, but the result changes shape every time and disappears with the conversation.",
      "Briefly treats summarising as a product rather than a prompt: a consistent output format, a history you can return to, and a usage model that can pay for the model calls behind it.",
    ],
    built: [
      "A Next.js frontend with drag-and-drop upload, a summary history, a detail view for each document, pricing and authentication flows validated with React Hook Form and Zod.",
      "A TypeScript Express API split into routes, controllers and services, with JWT-protected endpoints for uploading, listing, reading and deleting summaries.",
      "A summarisation pipeline built on LangChain’s PDF loader and Google’s Gemini model, plus Razorpay checkout for credit top-ups.",
    ],
    pipelineTitle: "From upload to summary",
    pipeline: [
      { title: "Upload", body: "Multer reads the file into memory with a 5 MB cap, so the PDF never touches the server’s disk." },
      { title: "Parse", body: "LangChain’s PDFLoader extracts each page’s text, which is joined into one document." },
      { title: "Summarise", body: "Gemini 2.0 Flash at temperature 0.4, guided by a system instruction that fixes headings, bullets and source order." },
      { title: "Normalise", body: "A small cleaning pass trims whitespace and sentence casing so every summary renders the same way." },
      { title: "Persist", body: "The summary is stored in MongoDB against the user, and one credit is deducted." },
    ],
    decisions: [
      {
        title: "Making LLM output predictable",
        body: "Model formatting drifted between documents. Instead of parsing loose Markdown, the system prompt defines one strict plain-text structure, a lower temperature narrows the variance, and a post-processing step normalises whatever still slips through.",
      },
      {
        title: "Credits checked before the model runs",
        body: "Each account starts with ten credits. The API confirms the balance before any text reaches Gemini and returns 403 when it is empty, so no summary is generated that the account can’t pay for.",
      },
      {
        title: "Payments verified on the server",
        body: "Razorpay orders are created server-side, and a payment only grants credits after the server recomputes the HMAC-SHA256 signature of the order and payment IDs with its own secret.",
      },
      {
        title: "History in a single round trip",
        body: "The history view uses one MongoDB aggregation (a $lookup with a sorted, projected sub-pipeline) to return the user and their summaries together, rather than chaining queries.",
      },
    ],
    shots: [
      { src: brieflyAuth, alt: "Briefly sign-in screen with an email and password form beside a welcome panel.", caption: "Authentication: the entry point of the live deployment.", frame: "desktop" },
    ],
    outcome: [
      "Briefly is deployed on Vercel, and the complete source, frontend and API, is public on GitHub.",
      "It was my first project to put an LLM behind a real product boundary: authentication, metering and payment, not just a prompt box. The same concerns, predictable model output and server-side trust, carry directly into the AI tooling I work on now.",
    ],
  },
  {
    slug: "photext",
    index: "02",
    name: "Photext",
    kind: "Text-to-image generator",
    year: "2025",
    timeline: "Mar - Apr 2025",
    role: "Solo: design, frontend, API",
    tagline: "Type a sentence, get an image.",
    summary:
      "A full-stack MERN platform that turns a written prompt into an image in seconds, with accounts, a credit balance and real payments behind it.",
    stack: ["React", "Vite", "Express", "MongoDB", "Clipdrop API", "Razorpay", "Tailwind CSS", "Framer Motion"],
    links: {
      live: "https://photext-ai.vercel.app/",
      code: "https://github.com/abbaskhalil042/photext-ai",
    },
    cover: photextHero,
    coverAlt: "Photext landing page: the headline “Photext-AI: Turn text to image, in seconds.” beside a carousel of generated images.",
    problem: [
      "Image models are powerful but awkward to reach: API keys, binary responses and per-call costs. Photext wraps that in a prompt-in, image-out flow anyone can use.",
      "The harder part was the business layer. Every generation costs money, so usage had to be metered and paid for without trusting the browser.",
    ],
    built: [
      "A React and Vite single-page app: an animated landing page with a showcase carousel, a prompt-to-result flow with progress feedback and one-click download, and plan purchase.",
      "An Express API covering registration and login (bcrypt and JWT), image generation, credit balance and Razorpay payments, with MongoDB models for users and transactions.",
    ],
    pipelineTitle: "One prompt, one image",
    pipeline: [
      { title: "Prompt", body: "The signed-in user submits a prompt; the request carries their JWT." },
      { title: "Check", body: "The server confirms the account has credits before any paid API call is made." },
      { title: "Generate", body: "Express calls Clipdrop’s text-to-image endpoint, so the provider key never reaches the browser." },
      { title: "Encode", body: "The binary response becomes a base64 data URI the client can show and download directly." },
      { title: "Debit", body: "One credit is deducted with an atomic MongoDB $inc." },
    ],
    decisions: [
      {
        title: "The provider stays behind the server",
        body: "Proxying generation through Express keeps the API key secret and gives the server a single place to enforce credits, validate input and handle provider errors.",
      },
      {
        title: "Atomic credit updates",
        body: "Credits are decremented with $inc rather than read, modify and write, so two quick requests can’t both spend the same credit.",
      },
      {
        title: "A transaction ledger for payments",
        body: "Buying a plan first records a Transaction; its ID becomes the Razorpay order receipt. Verification looks the transaction up and refuses one that is already marked paid, guarding against crediting the same purchase twice.",
      },
      {
        title: "Motion as feedback",
        body: "Generation takes a few seconds, so Framer Motion and a progress bar make that wait visible. The interface always shows that something is happening.",
      },
    ],
    shots: [
      { src: photextFlow, alt: "Photext “How it works” section with three steps: describe, generate, download.", caption: "How it works: the three-step flow, explained up front.", frame: "desktop" },
      { src: photextMobile, alt: "Photext landing page on a phone-sized screen.", caption: "Mobile: the same flow at 390px.", frame: "mobile" },
    ],
    outcome: [
      "Photext is live on Vercel with its full source on GitHub.",
      "It taught me how much of an AI product sits outside the model: authentication, metering, payment verification and error handling around a third-party API.",
    ],
  },
  {
    slug: "coddy",
    index: "03",
    name: "Coddy",
    kind: "Browser code editor",
    year: "2024",
    timeline: "2024",
    role: "Solo: frontend, API",
    tagline: "HTML, CSS and JavaScript, rendered as you type.",
    summary:
      "A web playground with a three-language editor, a live preview, and snippets you can save and share by URL, with or without an account.",
    stack: ["React", "TypeScript", "Vite", "Redux Toolkit", "RTK Query", "CodeMirror", "Express", "MongoDB"],
    links: {
      code: "https://github.com/abbaskhalil042/coddy-editor",
    },
    problem: [
      "Sharing a small front-end experiment usually means setting up a project. Coddy is the lightweight alternative: write HTML, CSS and JavaScript in the browser, see the result immediately, and share it with a link.",
    ],
    built: [
      "A resizable split-pane editor built on CodeMirror with per-language highlighting, and a preview pane that re-renders on every change.",
      "Redux Toolkit for editor state and RTK Query for the API, with tag-based cache invalidation so “My codes” refreshes after a save or delete.",
      "A TypeScript Express API with MongoDB that stores snippets, user accounts and ownership.",
    ],
    pipelineTitle: "Edit, render, share",
    pipeline: [
      { title: "Edit", body: "A Redux slice holds the HTML, CSS and JavaScript buffers; CodeMirror swaps language modes per tab." },
      { title: "Compose", body: "The three buffers are combined into a single HTML document." },
      { title: "Render", body: "That document is encoded as a data URI and loaded into an iframe, isolating it from the editor." },
      { title: "Save", body: "A POST stores the snippet in MongoDB; its document ID becomes the shareable URL." },
      { title: "Load", body: "Opening a URL fetches the snippet and tells the client whether the viewer owns it." },
    ],
    decisions: [
      {
        title: "Optional authentication",
        body: "A dedicated middleware lets anonymous visitors save snippets, but attaches the user when a valid token cookie is present, so sign-up is never a barrier to trying it.",
      },
      {
        title: "Preview isolation",
        body: "Rendering user code in its own iframe document keeps its styles and scripts away from the editor UI.",
      },
      {
        title: "Server-side ownership",
        body: "Delete and “is owner” checks happen on the server against the authenticated user, not on a flag sent by the client.",
      },
    ],
    shots: [],
    outcome: [
      "The source is public on GitHub. The original demo deployment is no longer online, so this case study shows the architecture rather than screenshots.",
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
