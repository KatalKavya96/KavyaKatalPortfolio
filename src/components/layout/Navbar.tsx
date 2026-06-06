"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/#projects" },
  { label: "Open Source", href: "/open-source" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-3">
        <Link href="/" className="flex items-center gap-3" aria-label="Go home">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-sm font-black text-ink">{profile.initials}</span>
          <span className="hidden text-sm font-semibold text-white sm:inline">{profile.name}</span>
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-4 py-2 text-sm text-white/72 transition hover:bg-white/8 hover:text-white">
              {item.label}
            </Link>
          ))}
        </div>
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/7 text-white md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      <div
        className={cn(
          "glass mx-auto mt-2 grid max-w-6xl gap-1 rounded-lg p-3 transition md:hidden",
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        )}
      >
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-md px-4 py-3 text-sm text-white/78 hover:bg-white/8">
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
