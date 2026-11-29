import { ogSize, renderOg } from "@/lib/og";

export const alt = "Abbas Khalil, Full-Stack Developer building interfaces for AI-powered products.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "Full-Stack Developer",
    title: "Hi, I’m Abbas Khalil",
    subtitle: "Building fast, thoughtful interfaces for AI-powered products.",
    footer: "React · Next.js · Node.js · GenAI",
  });
}
