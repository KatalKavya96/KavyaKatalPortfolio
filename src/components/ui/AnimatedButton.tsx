import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type AnimatedButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
};

export function AnimatedButton({ href, children, variant = "primary", className }: AnimatedButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition duration-300",
        variant === "primary"
          ? "bg-white text-ink shadow-glow hover:bg-acid"
          : "border border-white/15 bg-white/6 text-white hover:border-aqua/60 hover:bg-white/10",
        className
      )}
    >
      <span>{children}</span>
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  );
}
