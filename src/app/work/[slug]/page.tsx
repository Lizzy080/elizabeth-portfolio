import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { BackIcon } from "@/components/Icons";
import { NavPill } from "@/components/NavPill";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/content/site";
import { FundspaceCaseStudy } from "@/content/case-studies/Fundspace";
import { LearnFloCaseStudy } from "@/content/case-studies/LearnFlo";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// Case study pages. The URL is read inside <Suspense> so the shared page shell (nav, footer) stays instant.
export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <>
      <Suspense fallback={<main className="min-h-dvh" />}>
        <CaseStudy params={params} />
      </Suspense>
      <Footer />
      <NavPill />
    </>
  );
}

async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  // Full case studies; projects without one yet show the summary placeholder below.
  if (slug === "learnflo") return <LearnFloCaseStudy />;
  if (slug === "fundspace") return <FundspaceCaseStudy />;

  return (
      <main className="mx-auto w-full max-w-5xl px-6 pt-12">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
        >
          <BackIcon width={16} height={16} /> All work
        </Link>

        <Reveal>
          <p className="mt-12 text-sm text-faint">{project.kind}</p>
          <h1 className="mt-2 text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-[1] tracking-[-0.04em]">
            {project.name}
          </h1>
          <p className="mt-5 max-w-2xl text-xl text-muted">{project.oneLiner}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 overflow-hidden rounded-[28px] bg-surface p-3 sm:p-5">
          <video
            src={project.video}
            poster={project.poster}
            autoPlay
            muted
            loop
            playsInline
            aria-label={`${project.name} product animation`}
            className="aspect-video w-full rounded-[18px] object-cover"
          />
        </Reveal>

        <section className="mt-16">
          <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-muted">
            The 60-second version
          </h2>
          <dl className="mt-6 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
            {project.summary.map((s) => (
              <div key={s.label} className="bg-bg p-6 sm:p-8">
                <dt className="text-sm font-medium text-faint">{s.label}</dt>
                <dd className="mt-2 text-lg leading-relaxed">{s.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <p className="mt-16 rounded-2xl bg-surface p-6 text-center text-muted">
          The full case study, with every screen, is being laid out.
        </p>
      </main>
  );
}
