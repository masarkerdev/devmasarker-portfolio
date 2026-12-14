import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

const gradients = [
  "from-violet-600 via-fuchsia-700 to-indigo-950",
  "from-indigo-500 via-violet-800 to-black",
  "from-purple-500 via-purple-900 to-zinc-950",
  "from-fuchsia-500 via-violet-700 to-slate-950",
  "from-violet-400 via-indigo-700 to-black",
];

/** কভার ছবি না থাকলে সুন্দর gradient placeholder দেখায় */
export default function ProjectCover({ project, index = 0, className }: { project: Project; index?: number; className?: string }) {
  if (project.cover_url) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={project.cover_url} alt={project.title} className={cn("h-full w-full object-cover", className)} loading="lazy" />
    );
  }
  return (
    <div className={cn("relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br", gradients[index % gradients.length], className)}>
      <div
        className="absolute inset-0 opacity-20"
        style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.5) 1px, transparent 1px)", backgroundSize: "22px 22px" }}
      />
      <span className="relative px-8 text-center font-display text-4xl font-bold text-white/90 md:text-5xl">{project.title}</span>
    </div>
  );
}
