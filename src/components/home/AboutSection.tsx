import { Brain, Cpu, GitPullRequest, Rocket } from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

const interests = ["Frontend Development", "Full Stack Development", "Open Source", "System Design", "AI/ML", "Robotics", "Space Tech"];
const journey = [
  `${profile.education}.`,
  "Built product-style full-stack apps with Next.js, React, Express, Prisma, PostgreSQL, and MySQL.",
  "Grew an open-source contribution track across Apache Airflow, Meshery, Layer5, SAST, and Yantrix.",
  "Exploring AI/ML, data visualization, autonomous systems, and space-tech inspired software."
];

export function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About"
          title="A developer profile shaped by open source, full-stack systems, and applied AI."
          description={`${profile.location} - ${profile.linkedinSummary}.`}
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <GlowCard className="reveal p-6">
            <p className="text-lg leading-8 text-white/72">
              {profile.intro} I am connected with {profile.experience}, and my public work shows a practical mix of product engineering, community contribution, data analysis, and systems thinking.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {interests.map((interest) => (
                <span key={interest} className="rounded-md border border-white/10 bg-white/7 px-3 py-3 text-sm text-white/72">
                  {interest}
                </span>
              ))}
            </div>
          </GlowCard>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { icon: Rocket, title: "Product Engineering", text: "Maintainex, WorkSync, Cheff, LevelUp, and Electrify show dashboard-heavy full-stack product work." },
              { icon: GitPullRequest, title: "Open Source", text: `${profile.openSourceStats.prsAuthored} public authored PRs and ${profile.openSourceStats.issuesAuthored} public authored issues are visible through GitHub Search.` },
              { icon: Brain, title: "AI/ML", text: "Property intelligence combines ML pipelines, Streamlit deployment, RAG, and LangGraph workflows." },
              { icon: Cpu, title: "Systems + Space", text: "SAST, space-tech UI work, autonomous systems, and Cubesat experiments reflect a systems-first direction." }
            ].map((item) => (
              <GlowCard key={item.title} className="reveal">
                <item.icon className="h-6 w-6 text-acid" />
                <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/62">{item.text}</p>
              </GlowCard>
            ))}
          </div>
        </div>
        <div className="mt-8 grid gap-4">
          {journey.map((item, index) => (
            <div key={item} className="reveal flex gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-sm font-bold text-ink">{index + 1}</span>
              <p className="pt-1 text-white/68">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
