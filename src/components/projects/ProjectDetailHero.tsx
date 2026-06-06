import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import type { Project } from "@/data/projects";
import { GlowCard } from "@/components/ui/GlowCard";

export function ProjectDetailHero({ project }: { project: Project }) {
  return (
    <section className="relative z-10 pt-32">
      <div className="section-shell grid gap-8 pb-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="reveal">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-aqua">{project.category}</p>
          <h1 className="text-balance text-5xl font-semibold leading-tight text-white sm:text-6xl">{project.title}</h1>
          <p className="mt-6 text-lg leading-8 text-white/68">{project.longDescription}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span key={tech} className="rounded-full border border-white/10 bg-white/7 px-3 py-2 text-sm text-white/68">
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink transition hover:bg-acid">
              <Github className="h-4 w-4" />
              GitHub
            </a>
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/12 bg-white/7 px-5 text-sm font-semibold text-white/76 transition hover:border-aqua/60">
                <ExternalLink className="h-4 w-4" />
                Live Link
              </a>
            ) : null}
          </div>
        </div>
        <GlowCard className="reveal p-4">
          <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-white/10">
            <Image src={project.image} alt="" fill className="object-cover" priority sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </GlowCard>
      </div>
    </section>
  );
}
