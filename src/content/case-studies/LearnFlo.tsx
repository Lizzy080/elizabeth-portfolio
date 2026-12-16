// LearnFlo case study. Source of truth: learnflo-case-study-brief.md (Elizabeth's notes).
// Style (her direction): Habiba-like. Contents list on the left, few words, many screens.
// Honesty rule: anything not real (metrics, quotes, numbers in the designs) is labelled.
import Link from "next/link";
import Image from "next/image";
import { Page, ScrollShot, Shot } from "@/components/case/Shots";
import { Board, Card, Chapter, Decision, Eyebrow, Note, Statement } from "@/components/case/blocks";
import { ChapterNav } from "@/components/case/ChapterNav";
import { ArrowIcon, BackIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { lf } from "@/content/learnflo-media";

const chapters = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "The problem" },
  { id: "audience", label: "Who it's for" },
  { id: "solution", label: "Solution" },
  { id: "decisions", label: "Key decisions" },
  { id: "iteration", label: "Iteration" },
  { id: "screens", label: "Final screens" },
  { id: "system", label: "Design system" },
  { id: "ai", label: "Working with AI" },
  { id: "reflection", label: "Reflection" },
];

export function LearnFloCaseStudy() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pt-12 lg:grid lg:grid-cols-[170px_minmax(0,1fr)] lg:gap-14">
      {/* ── Left column: back link + contents ──────────── */}
      <aside className="lg:sticky lg:top-12 lg:h-fit">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
        >
          <BackIcon width={16} height={16} /> Back
        </Link>
        <div className="mt-10">
          <ChapterNav chapters={chapters} />
        </div>
      </aside>

      <main className="min-w-0 max-w-[880px]">
        {/* ── Overview ─────────────────────────────────── */}
        <header id="overview" className="scroll-mt-12 pt-10 lg:pt-0">
          <Reveal>
            <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">
              Self-initiated · AI product
            </span>
            <h1 className="mt-6 text-[clamp(2.75rem,6vw,4.5rem)] font-semibold leading-none tracking-[-0.045em]">
              LearnFlo
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              An AI discovery tool for learning videos. Describe what you want to learn in plain
              words, and get at most 3 videos picked for you, each with a reason. A learner
              community adds the human side.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                ["Role", "Solo product designer"],
                ["Type", "Self-initiated concept"],
                ["Platform", "Responsive web"],
                ["Tools", "Figma, Claude Code"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm text-faint">{k}</dt>
                  <dd className="mt-1 text-sm font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.15} className="mt-10 overflow-hidden rounded-[28px] bg-surface p-3 sm:p-6">
            <video
              src="/media/learnflo-thumb.mp4"
              poster="/media/learnflo-thumb.jpg"
              autoPlay
              muted
              loop
              playsInline
              aria-label="LearnFlo landing page, animated walkthrough"
              className="aspect-video w-full rounded-[16px] object-cover"
            />
          </Reveal>
        </header>

        {/* ── The problem ──────────────────────────────── */}
        <Chapter id="problem" title="“I want to learn X” turns into “I spent my evening browsing.”">
          <ol className="grid gap-3 sm:grid-cols-5">
            {[
              "Search for a topic",
              "Get dozens of results",
              "Click one. Not what you need",
              "Try another, and another",
              "30–40 min later, still not learning",
            ].map((step, i) => (
              <Reveal key={step} delay={i * 0.06}>
                <li
                  className={`flex h-full flex-col justify-between gap-6 rounded-[20px] p-5 ${
                    i === 4 ? "bg-ink text-bg" : "bg-surface"
                  }`}
                >
                  <span className="text-3xl font-black tabular-nums opacity-30">{i + 1}</span>
                  <span className="text-sm font-medium leading-snug">{step}</span>
                </li>
              </Reveal>
            ))}
          </ol>
          <p className="mt-4 text-sm text-faint">The 30–40 minutes is an estimate, not a measured figure.</p>

          <div className="mt-14">
            <Statement eyebrow="How might we">
              How might we get self-directed learners to the right video{" "}
              <span className="text-faint">on the first try?</span>
            </Statement>
          </div>
        </Chapter>

        {/* ── Who it's for ─────────────────────────────── */}
        <Chapter
          id="audience"
          title="Who it's for"
          lead="People who already learn on YouTube. They like the format. The search is what slows them down."
        >
          <Reveal>
            <ul className="max-w-2xl list-disc space-y-3 pl-5 marker:text-faint">
              {[
                ["Skill-seekers", "picking up one specific thing, like Figma auto layout or CSS grid."],
                ["Students", "filling gaps between classes on their own."],
                ["Professionals", "growing their careers in the time they have."],
                ["Curious beginners", "want to learn, but don't know where to start."],
              ].map(([t, d]) => (
                <li key={t} className="pl-1 leading-relaxed text-muted">
                  <span className="font-medium text-ink">{t}:</span> {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </Chapter>

        {/* ── Solution ─────────────────────────────────── */}
        <Chapter
          id="solution"
          title="Solution"
          lead="The AI does one job: it reads what you typed, shows what it understood, and hands back three videos with a reason for each."
        >
          <Reveal>
            <Shot media={lf["results-best"]} alt="LearnFlo Results page, best match" />
          </Reveal>
          <p className="mt-4 text-sm text-faint">
            Video counts, creators, views and match scores in the designs are illustrative.
          </p>
        </Chapter>

        {/* ── Key decisions ────────────────────────────── */}
        <Chapter id="decisions" title="Key decisions">
          <div className="grid gap-4 md:grid-cols-2">
            <Decision
              title="Videos only. No courses, no “resources”."
              why="I cut courses and other materials so LearnFlo could do one thing well: find the right video. Every card got simpler and the copy got clearer."
              tradeoff="A narrower product at launch, in exchange for a clear story."
            />
            <Decision
              title="Never more than 3 results."
              why="Too many choices is the problem, so more results can't be the fix. Three picks, each with a reason and a recap of what you asked, make the AI easy to trust."
              tradeoff="If none of the 3 fit, people need a way out, so every dead end leads to the community."
            />
          </div>
        </Chapter>

        {/* ── Iteration ────────────────────────────────── */}
        <Chapter
          id="iteration"
          title="Iteration"
          lead="The first landing page used soft peach washes on a white page. It felt calm but flat. For the final one I moved the colour into blurred orange gradient panels behind the hero, the AI step and the closing call to action, so the page has more visual pull while staying mostly white."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <figure>
              <ScrollShot media={lf["landing-v1"]} alt="LearnFlo landing, first version" height={460} />
              <p className="mt-3 px-1 font-medium">Before: soft peach</p>
            </figure>
            <figure>
              <ScrollShot media={lf["landing-final"]} alt="LearnFlo landing, final version" height={460} />
              <p className="mt-3 px-1 font-medium">After: gradient panels</p>
            </figure>
          </div>

          <div className="mt-14 space-y-6">
            <Eyebrow>What changed in the structure</Eyebrow>
            <Note label="Hero">
              A description became a working search box with example prompts, so visitors try the
              product straight away. I removed “See how it works” because the next section already
              shows it.
            </Note>
            <Note label="Navigation">
              I tried a floating pill nav, but it had no room for search. LearnFlo is search-first,
              so the full-width bar with search stayed.
            </Note>
            <Note label="Calls to action">
              The main button now appears in three places only: nav, hero and closing. “Become a
              creator” became a quiet text link.
            </Note>
            <Note label="Social proof">
              A testimonials section now sits before the community section.
            </Note>
          </div>
        </Chapter>

        {/* ── Final screens ────────────────────────────── */}
        <Chapter id="screens" title="Final screens">
          <div className="space-y-14">
            <figure className="space-y-5">
              <Note label="Landing page">The whole page, top to bottom.</Note>
              <Board>
                <div className="grid grid-cols-2 items-start gap-3 sm:gap-6">
                  <Page media={lf["lp-top"]} alt="LearnFlo landing page, first half" />
                  <Page media={lf["lp-bottom"]} alt="LearnFlo landing page, second half" />
                </div>
              </Board>
            </figure>

            <figure className="space-y-5">
              <Note label="Discover in motion">Type a goal, get your top 3.</Note>
              <Board>
                <video
                  src="/media/learnflo-discover.mp4"
                  poster="/media/learnflo-discover.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Typing a learning goal on AI Discover and getting the top 3 videos"
                  className="aspect-video w-full rounded-[10px] object-cover shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)]"
                />
              </Board>
            </figure>

            <figure className="space-y-5">
              <Note label="Inside the product">Home, AI Discover, Results, Video detail and Community.</Note>
              <Board>
                <div className="grid grid-cols-2 items-start gap-3 sm:gap-6">
                  <div className="space-y-3 sm:space-y-6">
                    <Page media={lf.home} alt="LearnFlo Home" />
                    <Page media={lf.detail} alt="LearnFlo Video detail" />
                  </div>
                  <div className="space-y-3 sm:space-y-6">
                    <Page media={lf.discover} alt="LearnFlo AI Discover" />
                    <Page media={lf.results} alt="LearnFlo Results" />
                    <Page media={lf.community} alt="LearnFlo Community" />
                  </div>
                </div>
              </Board>
            </figure>
          </div>
        </Chapter>

        {/* ── Design system ────────────────────────────── */}
        <Chapter
          id="system"
          title="Design system"
          lead="Colour tokens, a type scale, spacing and 30+ components, built before the screens."
        >
          <Board>
            <div className="grid grid-cols-2 items-start gap-3 sm:gap-6">
              {(["ds-colors", "ds-type"] as const).map((k) => (
                <Image
                  key={k}
                  src={lf[k].src}
                  alt={k === "ds-colors" ? "Design system: colours" : "Design system: typography"}
                  width={lf[k].w}
                  height={lf[k].h}
                  sizes="(min-width: 1100px) 420px, 46vw"
                  className="w-full rounded-[10px] ring-1 ring-line"
                />
              ))}
            </div>
          </Board>
        </Chapter>

        {/* ── Working with AI ──────────────────────────── */}
        <Chapter id="ai" title="Working with AI">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <Eyebrow>What AI did</Eyebrow>
              <ul className="mt-4 space-y-3 leading-relaxed text-muted">
                <li>Critiqued screens and caught issues I&apos;d stopped seeing</li>
                <li>Gathered colour research and a competitor colour map</li>
                <li>Sped up production in Figma</li>
                <li>Helped me build the site and the videos in code</li>
              </ul>
            </Card>
            <Card tone="ink">
              <Eyebrow>What I decided</Eyebrow>
              <ul className="mt-4 space-y-3 leading-relaxed opacity-80">
                <li>The scope, and the limit of 3 results</li>
                <li>Every direction, and every rejection</li>
                <li>Which version of each screen made it</li>
                <li>The final look, down to the details</li>
              </ul>
            </Card>
          </div>
        </Chapter>

        {/* ── Reflection ───────────────────────────────── */}
        <Chapter id="reflection" title="Reflection">
          <div className="space-y-6">
            <Note label="What I learned">
              Most of the good calls here were about doing less: 3 picks instead of a long list,
              and one accent colour.
            </Note>
            <Note label="Next">
              Test the Discover to Results flow with 5 people who learn on YouTube. Are 3 picks
              enough? Does the “why this one” line build trust?
            </Note>
            <Note label="Still to design">
              Onboarding in the new style, empty and no-results states, and dark mode.
            </Note>
          </div>
        </Chapter>

        {/* ── Next project ─────────────────────────────── */}
        <Link
          href="/work/fundspace"
          className="group mt-28 flex items-center justify-between gap-6 rounded-[28px] bg-surface p-8 sm:p-10"
        >
          <div>
            <p className="text-sm text-faint">Next project</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight">Fundspace</p>
          </div>
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line transition-all group-hover:rotate-45 group-hover:bg-ink group-hover:text-bg">
            <ArrowIcon />
          </span>
        </Link>
      </main>
    </div>
  );
}
