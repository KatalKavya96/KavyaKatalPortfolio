import { socials } from "@/data/socials";
import { profile } from "@/data/profile";
import { GlowCard } from "@/components/ui/GlowCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialIcon } from "@/components/home/SocialIcon";

export function SocialSection() {
  return (
    <section className="relative z-10 py-20">
      <div className="section-shell">
        <SectionHeading eyebrow="Profiles" title="Verified social and coding profiles." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {socials.map((social) => (
            <a key={social.name} href={social.url} target="_blank" rel="noreferrer" className="reveal group block">
              <GlowCard className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink transition group-hover:bg-acid">
                    <SocialIcon icon={social.icon} />
                  </span>
                  <div>
                    <p className="font-semibold text-white">{social.name}</p>
                    <p className="mt-1 text-sm text-white/48">
                      {social.detail ?? (social.icon === "github" ? `${profile.github.publicRepos} public repos` : social.icon === "linkedin" ? `${profile.linkedin.followers} followers` : "Public profile")}
                    </p>
                  </div>
                </div>
                <span className="text-aqua transition group-hover:translate-x-1">View</span>
              </GlowCard>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
