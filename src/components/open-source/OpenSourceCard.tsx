import Link from "next/link";
import { Github } from "lucide-react";
import type { OpenSourceContribution } from "@/data/openSource";
import { GlowCard } from "@/components/ui/GlowCard";

export function OpenSourceCard({ contribution }: { contribution: OpenSourceContribution }) {
  return (
    <GlowCard as="article" className="reveal flex h-full flex-col">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-aqua">{contribution.organization}</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">{contribution.repoName}</h2>
        </div>
        <Github className="h-6 w-6 text-white/55" />
      </div>
      <p className="mt-4 flex-1 text-sm leading-7 text-white/62">{contribution.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {contribution.contributionTypes.map((type) => (
          <span key={type} className="rounded-full bg-acid/10 px-3 py-1 text-xs font-medium text-acid">
            {type}
          </span>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {contribution.techStack.map((tech) => (
          <span key={tech} className="rounded-full border border-white/10 bg-white/7 px-3 py-1 text-xs text-white/62">
            {tech}
          </span>
        ))}
      </div>
      <div className="mt-6 flex gap-3">
        <Link href={`/open-source/${contribution.slug}`} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-acid">
          View Stats
        </Link>
        <a href={contribution.repoUrl} target="_blank" rel="noreferrer" className="rounded-full border border-white/12 bg-white/7 px-4 py-2 text-sm font-semibold text-white/70 transition hover:border-aqua/60 hover:text-white">
          Repository
        </a>
      </div>
    </GlowCard>
  );
}
