import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type GlowCardProps = HTMLAttributes<HTMLDivElement> & {
  as?: "div" | "article" | "section";
};

export function GlowCard({ as: Component = "div", className, children, ...props }: GlowCardProps) {
  return (
    <Component
      className={cn(
        "glass gradient-border relative overflow-hidden rounded-lg p-5 transition duration-300 hover:-translate-y-1 hover:shadow-glow",
        "before:pointer-events-none after:pointer-events-none after:absolute after:inset-x-6 after:top-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-white/50 after:to-transparent",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
