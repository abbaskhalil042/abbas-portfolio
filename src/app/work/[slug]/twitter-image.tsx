import { ogSize, renderOg } from "@/lib/og";
import { getProject, projects } from "@/lib/projects";

export const alt = "Project case study by Abbas Khalil";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  return renderOg({
    eyebrow: `Case study · ${p?.kind ?? ""}`,
    title: p?.name ?? "Case study",
    subtitle: p?.tagline,
    footer: p?.stack.slice(0, 4).join(" · ") ?? "",
  });
}
