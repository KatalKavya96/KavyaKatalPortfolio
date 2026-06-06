import { notFound } from "next/navigation";
import { Github } from "lucide-react";
import { ContributionTimeline } from "@/components/open-source/ContributionTimeline";
import { OpenSourceStatsDashboard } from "@/components/open-source/OpenSourceStatsDashboard";
import { GlowCard } from "@/components/ui/GlowCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { openSourceContributions } from "@/data/openSource";

export function generateStaticParams() {
  return openSourceContributions.map((contribution) => ({ slug: contribution.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const contribution = openSourceContributions.find((item) => item.slug === slug);
  return {
    title: contribution ? `${contribution.repoName} Stats | Kavya Katal` : "Open Source Stats | Kavya Katal"
  };
}

export default async function OpenSourceStatsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const contribution = openSourceContributions.find((item) => item.slug === slug);
  if (!contribution) notFound();

  const stats = contribution.stats;
  const chartRows = [
    { label: "PRs vs Issues", left: stats.prsRaised, right: stats.issuesRaised, leftLabel: "PRs", rightLabel: "Issues" },
    { label: "Merged vs Raised", left: stats.prsMerged, right: Math.max(stats.prsRaised - stats.prsMerged, 0), leftLabel: "Merged", rightLabel: "Open/Closed" },
    { label: "Lines Added vs Deleted", left: stats.linesAdded, right: stats.linesDeleted, leftLabel: "Added", rightLabel: "Deleted" }
  ];

  return (
    <main className="relative z-10 pt-32">
      <section className="section-shell pb-16">
        <div className="reveal max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-aqua">{contribution.organization}</p>
          <h1 className="text-balance text-5xl font-semibold leading-tight text-white sm:text-6xl">{contribution.repoName}</h1>
          <p className="mt-6 text-lg leading-8 text-white/68">{contribution.description}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {contribution.techStack.map((tech) => (
              <span key={tech} className="rounded-full border border-white/10 bg-white/7 px-3 py-2 text-sm text-white/68">
                {tech}
              </span>
            ))}
          </div>
          <a href={contribution.repoUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink transition hover:bg-acid">
            <Github className="h-4 w-4" />
            Repository Link
          </a>
        </div>
      </section>

      <section className="section-shell py-12">
        <SectionHeading eyebrow="Stats" title="Repository contribution dashboard." />
        <div className="mt-8">
          <OpenSourceStatsDashboard contribution={contribution} />
        </div>
      </section>

      <section className="section-shell py-12">
        <SectionHeading eyebrow="Breakdown" title="Contribution mix without needing a backend." />
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {chartRows.map((row) => {
            const total = row.left + row.right || 1;
            const leftWidth = Math.round((row.left / total) * 100);
            return (
              <GlowCard key={row.label} className="reveal">
                <h2 className="text-xl font-semibold text-white">{row.label}</h2>
                <div className="mt-6 h-4 overflow-hidden rounded-full bg-white/8">
                  <div className="h-full rounded-full bg-gradient-to-r from-aqua to-acid" style={{ width: `${leftWidth}%` }} />
                </div>
                <div className="mt-4 flex justify-between text-sm text-white/60">
                  <span>{row.leftLabel}: {row.left}</span>
                  <span>{row.rightLabel}: {row.right}</span>
                </div>
              </GlowCard>
            );
          })}
        </div>
      </section>

      <section className="section-shell py-12">
        <SectionHeading eyebrow="Timeline" title="Detailed contribution list." />
        <div className="mt-8">
          <ContributionTimeline contributions={contribution.contributions} />
        </div>
      </section>

      <section className="section-shell py-12">
        <SectionHeading eyebrow="Resources" title="Repository links and references." />
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {contribution.resources.map((resource) => (
            <a key={resource.label} href={resource.url} target="_blank" rel="noreferrer" className="reveal rounded-lg border border-white/10 bg-white/[0.05] p-4 text-white/72 transition hover:border-aqua/50 hover:text-white">
              {resource.label}
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
