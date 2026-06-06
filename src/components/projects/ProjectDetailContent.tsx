import type { Project } from "@/data/projects";
import { GlowCard } from "@/components/ui/GlowCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const sections: { key: keyof Pick<Project, "problem" | "built">; title: string }[] = [
  { key: "problem", title: "Problem Statement" },
  { key: "built", title: "What I Built" }
];

export function ProjectDetailContent({ project }: { project: Project }) {
  const listSections = [
    { title: "Key Features", items: project.features },
    { title: "Architecture / Flow", items: project.architecture },
    { title: "Challenges Faced", items: project.challenges },
    { title: "What I Learned", items: project.learnings },
    { title: "Future Improvements", items: project.future }
  ];

  return (
    <section className="relative z-10 py-20">
      <div className="section-shell grid gap-8 lg:grid-cols-[250px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-28 rounded-lg border border-white/10 bg-white/[0.04] p-4">
            {["Problem", "Built", "Features", "Architecture", "Challenges", "Learnings", "Future", "Resources"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="block rounded-md px-3 py-2 text-sm text-white/58 transition hover:bg-white/8 hover:text-white">
                {item}
              </a>
            ))}
          </div>
        </aside>
        <div className="space-y-8">
          {sections.map((section) => (
            <GlowCard key={section.key} id={section.title.split(" ")[0].toLowerCase()} className="reveal p-6">
              <h2 className="text-2xl font-semibold text-white">{section.title}</h2>
              <p className="mt-4 text-base leading-8 text-white/68">{project[section.key]}</p>
            </GlowCard>
          ))}
          {listSections.map((section) => (
            <GlowCard key={section.title} id={section.title.split(" ")[0].toLowerCase()} className="reveal p-6">
              <h2 className="text-2xl font-semibold text-white">{section.title}</h2>
              <div className="mt-5 grid gap-3">
                {section.items.map((item, index) => (
                  <div key={item} className="flex gap-3 rounded-md border border-white/10 bg-white/[0.04] p-4">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-aqua/15 text-sm font-semibold text-aqua">{index + 1}</span>
                    <p className="text-white/66">{item}</p>
                  </div>
                ))}
              </div>
            </GlowCard>
          ))}
          <div id="resources">
            <SectionHeading eyebrow="Resources" title="Related links" />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.resources.map((resource) => (
                <a key={resource.label} href={resource.url} target="_blank" rel="noreferrer" className="reveal rounded-lg border border-white/10 bg-white/[0.05] p-4 text-white/72 transition hover:border-aqua/50 hover:text-white">
                  {resource.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
