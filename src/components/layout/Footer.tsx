import { socials } from "@/data/socials";
import { profile } from "@/data/profile";
import { SocialIcon } from "@/components/home/SocialIcon";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 py-10">
      <div className="section-shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-white">{profile.name}</p>
          <p className="mt-1 text-sm text-white/55">{profile.headline}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {socials.slice(0, 5).map((social) => (
            <a key={social.name} href={social.url} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/7 text-white/70 transition hover:border-aqua/50 hover:text-white" aria-label={social.name}>
              <SocialIcon icon={social.icon} className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
