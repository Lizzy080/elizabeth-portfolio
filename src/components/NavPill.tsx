"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mailto, person } from "@/content/site";
import { LinkedInIcon, MailIcon, XIcon } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
];

const socialIcon: Record<string, typeof XIcon> = { LinkedIn: LinkedInIcon, X: XIcon };

/** Floating pill at the bottom of every page: pages, email, socials, theme. */
export function NavPill() {
  const path = usePathname();
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-5 z-50 flex justify-center px-4 pointer-events-none"
    >
      <div className="pointer-events-auto flex items-center gap-1 rounded-full bg-pill p-1.5 text-pill-ink shadow-[0_10px_30px_-10px_rgba(0,0,0,0.45)]">
        {links.map((l) => {
          const active = l.href === "/" ? path === "/" : false;
          return (
            <Link
              key={l.label}
              href={l.href}
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors sm:px-4 ${
                active ? "bg-pill-ink text-pill" : "hover:bg-pill-ink/10"
              }`}
            >
              {l.label}
            </Link>
          );
        })}
        <span className="mx-1 h-5 w-px bg-pill-ink/20" aria-hidden />
        <a
          href={mailto}
          aria-label={`Email ${person.firstName}`}
          className="grid size-10 place-items-center rounded-full hover:bg-pill-ink/10"
        >
          <MailIcon />
        </a>
        {person.socials.map((s) => {
          const Icon = socialIcon[s.label];
          return (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="hidden size-10 place-items-center rounded-full hover:bg-pill-ink/10 sm:grid"
            >
              {Icon ? <Icon width={16} height={16} /> : s.label}
            </a>
          );
        })}
        <ThemeToggle className="hover:bg-pill-ink/10" />
      </div>
    </nav>
  );
}
