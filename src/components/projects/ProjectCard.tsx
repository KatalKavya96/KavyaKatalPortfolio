import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import type { Project } from "@/data/projects";
import { GlowCard } from "@/components/ui/GlowCard";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <GlowCard as="article" className="reveal group flex h-full flex-col p-4">
      <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-white/10 bg-white/5">
        <Image src={project.image} alt="" fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, 100vw" />
        <span className="absolute left-3 top-3 rounded-full bg-ink/75 px-3 py-1 text-xs font-semibold text-aqua backdrop-blur">{project.category}</span>
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <h3 className="text-xl font-semibold text-white">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-white/62">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.techStack.slice(0, 4).map((tech) => (
            <span key={tech} className="rounded-full border border-white/10 bg-white/7 px-3 py-1 text-xs text-white/65">
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link href={`/projects/${project.slug}`} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-acid">
            View Details
          </Link>
          <a href={project.githubUrl} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/7 text-white/68 transition hover:border-aqua/60 hover:text-white" aria-label={`${project.title} GitHub`}>
            <Github className="h-4 w-4" />
          </a>
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/7 text-white/68 transition hover:border-aqua/60 hover:text-white" aria-label={`${project.title} live site`}>
              <ExternalLink className="h-4 w-4" />
            </a>
          ) : null}
        </div>
      </div>
    </GlowCard>
  );
}
