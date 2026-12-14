import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectView from "@/components/ProjectView";
import { getProjects } from "@/lib/queries";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const projects = await getProjects();
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) return { title: "Project" };
  return {
    title: p.title,
    description: p.summary_en,
    openGraph: p.cover_url ? { images: [p.cover_url] } : undefined,
  };
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const projects = await getProjects();
  const i = projects.findIndex((x) => x.slug === params.slug);
  if (i < 0) notFound();
  const next = projects[(i + 1) % projects.length];
  return <ProjectView project={projects[i]} next={next} index={i} />;
}
