import { Github, GitPullRequest, LineChart, Star, type LucideIcon } from "lucide-react";
import { OpenSourceCard } from "@/components/open-source/OpenSourceCard";
import { GlowCard } from "@/components/ui/GlowCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { openSourceContributions, openSourceSummary } from "@/data/openSource";
import { profile } from "@/data/profile";
import { formatNumber } from "@/lib/utils";

export const metadata = {
  title: "Open Source | Kavya Katal"
};

export default function OpenSourcePage() {
  const selectedTotals = openSourceContributions.reduce(
    (acc, item) => {
      acc.prs += item.stats.prsRaised;
      acc.merged += item.stats.prsMerged;
      acc.issues += item.stats.issuesRaised;
      acc.commits += item.stats.commits;
      acc.lines += item.stats.linesAdded + item.stats.linesDeleted;
      return acc;
    },
    { prs: 0, merged: 0, issues: 0, commits: 0, lines: 0 }
  );
  const statCards: { label: string; value: number; Icon: LucideIcon }[] = [
    { label: "Authored PRs", value: openSourceSummary.prsAuthored, Icon: GitPullRequest },
    { label: "Merged PRs", value: openSourceSummary.prsMerged, Icon: Star },
    { label: "Issues", value: openSourceSummary.issuesAuthored, Icon: LineChart },
    { label: "Selected Repos", value: selectedTotals.prs, Icon: Github }
  ];

  return (
    <main className="relative z-10 pt-32">
      <section className="section-shell pb-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div className="reveal">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-aqua">Open Source</p>
            <h1 className="text-balance text-5xl font-semibold leading-tight text-white sm:text-6xl">A contribution record built like a project dashboard.</h1>
            <p className="mt-6 text-lg leading-8 text-white/68">
              Track Kavya's public contribution clusters across Apache Airflow, Meshery, Layer5, SAST, and Yantrix using editable local data and verified GitHub Search totals.
            </p>
            <a href={profile.github.url} target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink transition hover:bg-acid">
              <Github className="h-4 w-4" />
              GitHub Profile
            </a>
          </div>
          <GlowCard className="reveal p-6">
            <div className="grid grid-cols-2 gap-4">
              {statCards.map(({ label, value, Icon }) => (
                <div key={label} className="rounded-md border border-white/10 bg-white/[0.04] p-4">
                  <Icon className="h-5 w-5 text-acid" />
                  <p className="mt-4 text-3xl font-semibold text-white">{formatNumber(value)}</p>
                  <p className="mt-1 text-sm text-white/52">{label}</p>
                </div>
              ))}
            </div>
          </GlowCard>
        </div>
      </section>

      <section className="section-shell py-16">
        <SectionHeading eyebrow="Repositories" title="Contribution cards for every project or organization." />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {openSourceContributions.map((contribution) => (
            <OpenSourceCard key={contribution.slug} contribution={contribution} />
          ))}
        </div>
      </section>

      <section className="section-shell py-16">
        <SectionHeading eyebrow="Timeline" title="A simple growth path from fixes to deeper ownership." />
        <div className="mt-10 grid gap-4">
          {["First issue reports with reproducible screenshots", "Small UI and documentation PRs", "Accessibility and regression fixes", "PR reviews and architecture feedback", "Repository-specific stats and contribution storytelling"].map((item, index) => (
            <div key={item} className="reveal flex gap-4 rounded-lg border border-white/10 bg-white/[0.05] p-5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-sm font-bold text-ink">{index + 1}</span>
              <p className="pt-1 text-white/68">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell py-16">
        <SectionHeading eyebrow="Highlights" title="Selected contribution highlights." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {openSourceContributions.flatMap((item) => item.highlights.slice(0, 2).map((highlight) => ({ highlight, repo: item.repoName }))).map((item) => (
            <GlowCard key={`${item.repo}-${item.highlight}`} className="reveal">
              <p className="text-sm text-aqua">{item.repo}</p>
              <p className="mt-3 text-lg font-semibold text-white">{item.highlight}</p>
            </GlowCard>
          ))}
        </div>
      </section>
    </main>
  );
}
