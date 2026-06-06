import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("reveal max-w-3xl", className)}>
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-aqua">{eyebrow}</p>
      <h2 className="text-balance text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">{title}</h2>
      {description ? <p className="mt-5 text-base leading-8 text-white/68 sm:text-lg">{description}</p> : null}
    </div>
  );
}
