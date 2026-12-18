import Image from "next/image";
import { Footer } from "@/components/Footer";
import { MailIcon } from "@/components/Icons";
import { NavPill } from "@/components/NavPill";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { mailto, person, process, projects } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <main className="mx-auto w-full max-w-6xl px-6">
        {/* ── Intro ─────────────────────────────────────────── */}
        <section className="pt-16 sm:pt-24">
          <Reveal className="flex items-center gap-4">
            {/* Swapped for the animated avatar once it exists. */}
            <Image
              src={person.photo}
              alt={person.name}
              width={64}
              height={64}
              priority
              className="size-14 rounded-2xl object-cover sm:size-16"
            />
            <div>
              <p className="text-lg font-semibold leading-tight">{person.name}</p>
              <p className="text-muted">{person.role} · Fintech &amp; AI · Lagos, Nigeria
                <span className="block sm:inline"><span className="hidden sm:inline"> · </span>Open to internships and junior roles</span></p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-10 max-w-4xl text-[clamp(2.5rem,6.4vw,5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              I don&apos;t wait for the brief.
              <span className="block text-faint">
                I find the problem, then design the product.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
              I&apos;m a product designer who used to be a graphic designer. I moved from
              designing visuals for brands to shaping the products people use every day. My case
              studies start with problems I noticed myself, then research, real people, AI as my
              design partner, and the business behind the screens.
            </p>
          </Reveal>

          <Reveal delay={0.24} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={mailto}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 font-medium text-bg transition-transform hover:-translate-y-0.5"
            >
              <MailIcon /> Email me
            </a>
            <a
              href="#work"
              className="inline-flex h-12 items-center rounded-full border border-line px-6 font-medium transition-colors hover:border-ink"
            >
              See my work
            </a>
          </Reveal>
        </section>

        {/* ── Work ──────────────────────────────────────────── */}
        <section id="work" className="scroll-mt-10 pt-28 sm:pt-36">
          <Reveal className="flex items-baseline justify-between border-b border-line pb-5">
            <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-muted">
              Selected work
            </h2>
            <p className="text-sm text-faint">{projects.length} self-initiated case studies</p>
          </Reveal>
          <div className="mt-10 grid gap-16 md:grid-cols-2 md:gap-8">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <ProjectCard project={p} index={i} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── How I work ────────────────────────────────────── */}
        <section id="process" className="pt-32 sm:pt-40">
          <Reveal>
            <h2 className="text-[clamp(2.75rem,9vw,7.5rem)] font-black uppercase leading-[0.9] tracking-[-0.04em]">
              How I
              <span
                className="block text-transparent"
                style={{ WebkitTextStroke: "1.5px var(--ink)" }}
              >
                work
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-lg text-muted">
              AI makes screens fast. The real work is deciding which problem is worth solving, and why
              it matters to the people and the business.
            </p>
          </Reveal>

          <ol className="mt-14 border-t border-line">
            {process.map((step, i) => (
              <li key={step.title} className="border-b border-line">
                <Reveal
                  delay={i * 0.04}
                  className="grid grid-cols-[3.5rem_1fr] gap-4 py-7 sm:grid-cols-[6rem_1fr_auto] sm:items-center sm:gap-8"
                >
                  <span className="text-3xl font-black tracking-tight text-faint sm:text-5xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-muted">{step.text}</p>
                  </div>
                  {step.ai && (
                    <span className="col-start-2 w-fit rounded-full bg-surface px-3 py-1 text-xs font-medium text-muted sm:col-start-auto">
                      AI-assisted
                    </span>
                  )}
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        {/* ── About ─────────────────────────────────────────── */}
        <section id="about" className="scroll-mt-10 pt-32 sm:pt-40">
          <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-20">
            <Reveal>
              <h2 className="text-[clamp(2.75rem,9vw,7.5rem)] font-black uppercase leading-[0.9] tracking-[-0.04em]">
                About
                <span
                  className="block text-transparent"
                  style={{ WebkitTextStroke: "1.5px var(--ink)" }}
                >
                  me
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="space-y-6 text-lg leading-relaxed text-muted">
              <p>
                <span className="font-medium text-ink">From graphic design to product.</span>{" "}
                Designing for brands taught me craft and visual judgement. What pulled me into
                product design was wanting to shape the experiences people rely on every day, not
                just how they look.
              </p>
              <p>
                <span className="font-medium text-ink">Trained, then self-driven.</span> I hold a
                Diploma in Product Design from AltSchool Africa. Since then I&apos;ve been finding
                real problems and designing my way through them, without waiting for a client to
                hand me one.
              </p>
              <p>
                <span className="font-medium text-ink">Off the clock.</span> I analyse movies for
                the lessons hiding in them, and I read self-help and spiritual books for the
                practical kind of wisdom.
              </p>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
      <NavPill />
    </>
  );
}
