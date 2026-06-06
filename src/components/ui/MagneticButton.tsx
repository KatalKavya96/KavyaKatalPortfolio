"use client";

import { useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

type MagneticButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export function MagneticButton({ className, children, onMouseLeave, onMouseMove, ...props }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);

  return (
    <button
      ref={ref}
      className={cn(
        "rounded-full border border-white/12 bg-white/7 px-4 py-2 text-sm font-medium text-white/78 transition hover:border-aqua/60 hover:text-white",
        className
      )}
      onMouseMove={(event) => {
        const button = ref.current;
        if (button) {
          const rect = button.getBoundingClientRect();
          gsap.to(button, {
            x: (event.clientX - rect.left - rect.width / 2) * 0.16,
            y: (event.clientY - rect.top - rect.height / 2) * 0.16,
            duration: 0.25,
            ease: "power2.out"
          });
        }
        onMouseMove?.(event);
      }}
      onMouseLeave={(event) => {
        if (ref.current) {
          gsap.to(ref.current, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.35)" });
        }
        onMouseLeave?.(event);
      }}
      {...props}
    >
      {children}
    </button>
  );
}
