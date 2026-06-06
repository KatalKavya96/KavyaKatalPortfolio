import { skills } from "@/data/skills";
import { GlowCard } from "@/components/ui/GlowCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SkillsSection() {
  return (
    <section className="relative z-10 py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="Skills" title="A grouped skill map for product, systems, AI, and robotics work." />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((group) => (
            <GlowCard key={group.group} className="reveal">
              <h3 className="text-xl font-semibold text-white">{group.group}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span key={skill} className="rounded-full bg-white/8 px-3 py-2 text-sm text-white/68 transition hover:bg-white/14 hover:text-white">
                    {skill}
                  </span>
                ))}
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
