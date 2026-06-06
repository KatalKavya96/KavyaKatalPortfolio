"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { socials } from "@/data/socials";
import { profile } from "@/data/profile";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { GlowCard } from "@/components/ui/GlowCard";
import { SocialIcon } from "@/components/home/SocialIcon";

const roles = ["Open Source Contributor", "Full Stack Developer", "AI/ML Explorer", "Systems Builder", "Space Tech Builder"];

export function HeroSection() {
  const scope = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => setRoleIndex((index) => (index + 1) % roles.length), 1800);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.from(".hero-word", { y: 60, autoAlpha: 0, stagger: 0.07, duration: 0.9, ease: "power3.out" });
      gsap.from(".hero-float", { y: 24, autoAlpha: 0, stagger: 0.12, delay: 0.35, duration: 0.8, ease: "power3.out" });
      gsap.to(".hero-orbit", { rotate: 360, duration: 28, repeat: -1, ease: "none" });
    }, scope);

    return () => context.revert();
  }, []);

  return (
    <section ref={scope} className="relative isolate min-h-screen overflow-hidden pt-32">
      <div className="parallax-slow absolute inset-0 -z-10 bg-hero-grid bg-[length:48px_48px] opacity-45" />
      <div className="absolute left-1/2 top-28 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full border border-aqua/20 opacity-50 hero-orbit" />
      <div className="section-shell grid min-h-[calc(100vh-8rem)] items-center gap-10 pb-16 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <div className="hero-float mb-5 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm text-white/78">
            <Sparkles className="h-4 w-4 text-acid" />
            {profile.availability}
          </div>
          <h1 className="text-balance text-5xl font-semibold leading-[0.98] text-white sm:text-6xl lg:text-6xl xl:text-7xl">
            <span className="hero-word inline-block">Kavya</span>{" "}
            <span className="hero-word inline-block">Katal</span>
            <span className="hero-word mt-3 block bg-gradient-to-r from-aqua via-white to-acid bg-clip-text pb-2 text-transparent">
              {profile.heroLine}
            </span>
          </h1>
          <p className="hero-float mt-6 max-w-2xl text-lg leading-8 text-white/68">{profile.intro}</p>
          <div className="hero-float mt-6 inline-flex min-h-12 items-center rounded-full border border-white/12 bg-white/7 px-4 text-sm text-white/70">
            Current signal: <span className="ml-2 font-semibold text-aqua">{roles[roleIndex]}</span>
          </div>
          <div className="hero-float mt-8 flex flex-wrap gap-3">
            <AnimatedButton href="#projects">View Projects</AnimatedButton>
            <AnimatedButton href="/open-source" variant="ghost">
              Open Source Work
            </AnimatedButton>
            <AnimatedButton href="#contact" variant="ghost">
              Contact Me
            </AnimatedButton>
          </div>
          <div className="hero-float mt-8 flex flex-wrap gap-3">
            {socials.map((social) => (
              <a key={social.name} href={social.url} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/7 text-white/72 transition hover:-translate-y-1 hover:border-aqua/60 hover:text-white" aria-label={social.name}>
                <SocialIcon icon={social.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="hero-float relative min-h-[460px] xl:min-h-[520px]">
          <GlowCard className="absolute left-0 top-10 w-64 rotate-[-5deg] p-5">
            <p className="text-sm text-white/55">Featured Track</p>
            <p className="mt-2 text-2xl font-semibold text-white">{profile.openSourceStats.prsAuthored} PRs authored</p>
            <div className="mt-5 h-24 rounded-md bg-[linear-gradient(135deg,rgba(96,239,255,.26),rgba(255,122,144,.18)),linear-gradient(90deg,transparent_0_15%,rgba(255,255,255,.12)_15%_16%,transparent_16%)]" />
          </GlowCard>
          <GlowCard className="absolute right-0 top-0 w-72 rotate-[4deg] p-5">
            <p className="text-sm text-white/55">GitHub + LinkedIn</p>
            <p className="mt-2 text-2xl font-semibold text-white">{profile.linkedinSummary}</p>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {["Airflow", "Meshery", "Layer5", "SAST", "ML", "API"].map((item) => (
                <span key={item} className="rounded-full bg-white/8 px-3 py-2 text-center text-xs text-white/72">
                  {item}
                </span>
              ))}
            </div>
          </GlowCard>
          <GlowCard className="absolute bottom-10 left-1/2 w-80 -translate-x-1/2 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/55">Public GitHub</p>
                <p className="mt-1 text-3xl font-semibold text-white">{profile.github.publicRepos} repos</p>
              </div>
              <ArrowUpRight className="h-8 w-8 text-acid" />
            </div>
            <div className="mt-5 space-y-3">
              {[82, 68, 92].map((width, index) => (
                <div key={index} className="h-2 rounded-full bg-white/8">
                  <div className="h-full rounded-full bg-gradient-to-r from-aqua to-acid" style={{ width: `${width}%` }} />
                </div>
              ))}
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
}
