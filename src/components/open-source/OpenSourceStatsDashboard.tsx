"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { OpenSourceContribution } from "@/data/openSource";
import { formatNumber } from "@/lib/utils";
import { GlowCard } from "@/components/ui/GlowCard";

export function OpenSourceStatsDashboard({ contribution }: { contribution: OpenSourceContribution }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const stats = contribution.stats;
  const cards = [
    ["PRs Raised", stats.prsRaised],
    ["PRs Merged", stats.prsMerged],
    ["Issues Raised", stats.issuesRaised],
    ["PRs Reviewed", stats.prReviewed],
    ["Commits", stats.commits],
    ["Lines Added", stats.linesAdded],
    ["Lines Deleted", stats.linesDeleted],
    ["Total Lines Changed", stats.linesAdded + stats.linesDeleted]
  ] as const;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !ref.current) return;
    gsap.fromTo(ref.current.querySelectorAll(".stat-card"), { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.06, duration: 0.55, ease: "power3.out" });
  }, [visible]);

  return (
    <div ref={ref} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map(([label, value]) => (
        <GlowCard key={label} className="stat-card p-5 opacity-0">
          <p className="text-sm text-white/52">{label}</p>
          <p className="mt-3 text-3xl font-semibold text-white">{visible ? formatNumber(value) : "0"}</p>
        </GlowCard>
      ))}
    </div>
  );
}
