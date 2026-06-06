import { Github, Linkedin, Send } from "lucide-react";
import { socials } from "@/data/socials";
import { profile } from "@/data/profile";
import { GlowCard } from "@/components/ui/GlowCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialIcon } from "@/components/home/SocialIcon";

export function ContactSection() {
  return (
    <section id="contact" className="relative z-10 py-24">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something polished, useful, and slightly impossible-looking."
          description="The form is static for now. For real contact, use the verified GitHub and LinkedIn profile links."
        />
        <GlowCard className="reveal p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm text-white/62">
              Name
              <input className="min-h-12 rounded-md border border-white/10 bg-white/7 px-4 text-white outline-none transition focus:border-aqua/60" placeholder="Your name" />
            </label>
            <label className="grid gap-2 text-sm text-white/62">
              Email
              <input className="min-h-12 rounded-md border border-white/10 bg-white/7 px-4 text-white outline-none transition focus:border-aqua/60" placeholder="you@example.com" />
            </label>
            <label className="grid gap-2 text-sm text-white/62 sm:col-span-2">
              Message
              <textarea className="min-h-32 rounded-md border border-white/10 bg-white/7 px-4 py-3 text-white outline-none transition focus:border-aqua/60" placeholder="Tell me about the project..." />
            </label>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a href={profile.linkedin.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink transition hover:bg-acid">
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a href={profile.github.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/12 bg-white/7 px-5 text-sm font-semibold text-white/75 transition hover:border-aqua/60">
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/12 bg-white/7 px-5 text-sm font-semibold text-white/75">
              <Send className="h-4 w-4" />
              Static Form
            </button>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {socials.slice(0, 5).map((social) => (
              <a key={social.name} href={social.url} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/7 text-white/70 transition hover:border-aqua/50 hover:text-white" aria-label={social.name}>
                <SocialIcon icon={social.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </GlowCard>
      </div>
    </section>
  );
}
