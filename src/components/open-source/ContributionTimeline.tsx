import type { ContributionItem } from "@/data/openSource";

export function ContributionTimeline({ contributions }: { contributions: ContributionItem[] }) {
  return (
    <div className="grid gap-4">
      {contributions.map((item) => (
        <a key={item.title} href={item.url} target="_blank" rel="noreferrer" className="reveal rounded-lg border border-white/10 bg-white/[0.05] p-5 transition hover:border-aqua/50">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-aqua/12 px-3 py-1 text-xs font-semibold text-aqua">{item.type}</span>
            <span className="rounded-full bg-white/8 px-3 py-1 text-xs text-white/62">{item.status}</span>
            <span className="text-xs text-white/45">{item.date}</span>
          </div>
          <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
          <p className="mt-3 text-sm leading-7 text-white/62">{item.description}</p>
        </a>
      ))}
    </div>
  );
}
