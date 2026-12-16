import { mailto, person } from "@/content/site";

/** Footer with the big script signature as a faint watermark (Wuraola-style, monochrome). */
export function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 pt-16 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-sm">
          <p className="text-2xl font-semibold tracking-tight">Have a problem worth solving?</p>
          <a
            href={mailto}
            className="mt-3 inline-block text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
          >
            {person.email}
          </a>
        </div>
        <ul className="flex gap-6 text-sm font-medium">
          {person.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-ink"
              >
                {s.label} ↗
              </a>
            </li>
          ))}
          <li>
            <a href={mailto} className="text-muted transition-colors hover:text-ink">
              Email ↗
            </a>
          </li>
        </ul>
      </div>

      {/* The signature. Decorative: the name is already in the copyright line. */}
      <div aria-hidden className="relative select-none">
        <p
          className="text-center font-script leading-[0.9] text-transparent"
          style={{
            fontSize: "clamp(7rem, 26vw, 22rem)",
            WebkitTextStroke: "1px color-mix(in srgb, var(--ink) 22%, transparent)",
            backgroundImage:
              "linear-gradient(to bottom, color-mix(in srgb, var(--ink) 9%, transparent), transparent 85%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            paddingBottom: "0.08em",
          }}
        >
          {person.firstName}
        </p>
      </div>

      <p className="pb-28 text-center text-sm text-faint">
        © 2026 {person.name}. Designed with care, built with AI.
      </p>
    </footer>
  );
}
