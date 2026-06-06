"use client";

import { useMemo, useState } from "react";
import { projectCategories, projects, type ProjectCategory } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/utils";

type Filter = "All" | ProjectCategory;

export function ProjectsSection() {
  const [active, setActive] = useState<Filter>("All");
  const filteredProjects = useMemo(() => (active === "All" ? projects : projects.filter((project) => project.category === active)), [active]);

  return (
    <section id="projects" className="relative z-10 py-24">
      <div className="section-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Projects"
            title="Seven tracks, one portfolio system."
            description="Filter by category, open detail pages, and replace every placeholder project from the static data file."
          />
          <div className="reveal flex flex-wrap gap-2">
            {(["All", ...projectCategories] as Filter[]).map((category) => (
              <MagneticButton
                key={category}
                type="button"
                onClick={() => setActive(category)}
                className={cn(active === category && "border-aqua/70 bg-aqua/15 text-white shadow-glow")}
              >
                {category}
              </MagneticButton>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
