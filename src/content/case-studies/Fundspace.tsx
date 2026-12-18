// Fundspace case study. Source of truth: Funspace Animations/fundspace-case-study-brief.md + HANDOFF.md.
// Same layout as LearnFlo (Habiba-style contents on the left, few words), with phone layouts
// from Wuraola, FinPilot and Budgetly. Only the approved animations are used.
import Image from "next/image";
import Link from "next/link";
import { Card, Chapter, Decision, Eyebrow, Note, Statement } from "@/components/case/blocks";
import { ChapterNav } from "@/components/case/ChapterNav";
import { Clip, Flow, Phone, PhoneGrid, PhoneRow, Wall } from "@/components/case/Phones";
import { ArrowIcon, BackIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

const chapters = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "The problem" },
  { id: "audience", label: "Who it's for" },
  { id: "solution", label: "Solution" },
  { id: "decisions", label: "Key decisions" },
  { id: "iteration", label: "Iteration" },
  { id: "screens", label: "Final screens" },
  { id: "ai", label: "Working with AI" },
  { id: "reflection", label: "Reflection" },
];

const m = "/media/fundspace";

/** Every final screen for the wall (a few repeat at the end to fill the last row). */
const allScreens = [
  "ob-splash", "ob-1", "ob-2", "ob-3", "auth-signup", "auth-verify", "auth-login", "q1",
  "q2", "q3", "q4", "q5", "q6", "home", "spaces", "detail-savings",
  "detail-budget", "create-type", "create-savings", "confirm-savings", "confirm-loading", "confirm-success", "create-budget", "confirm-budget",
  "add", "add-source", "add-from-space", "add-loading", "add-success", "send", "send-filled", "send-amount",
  "send-confirm", "send-sending", "send-success", "analytics", "analytics-budget", "analytics-savings", "insights", "spaces",
  "profile", "home", "spaces", "analytics", "insights", "confirm-success", "ob-2", "detail-savings",
];

export function FundspaceCaseStudy() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pt-12 lg:grid lg:grid-cols-[170px_minmax(0,1fr)] lg:gap-14">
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
              Self-initiated · Fintech
            </span>
            <h1 className="mt-6 text-[clamp(2.75rem,6vw,4.5rem)] font-semibold leading-none tracking-[-0.045em]">
              Fundspace
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              A personal finance app for Nigerians. You give every naira a place to go by sorting
              your money into Spaces, then see what is happening with it and what to do next.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                ["Role", "Product designer"],
                ["Type", "Self-initiated concept"],
                ["Platform", "Mobile app"],
                ["Tools", "Figma, Claude Code"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm text-faint">{k}</dt>
                  <dd className="mt-1 text-sm font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.15} className="mt-10">
            <Clip
              src={`${m}/create-a-space.mp4`}
              poster={`${m}/create-a-space.jpg`}
              label="Creating a savings Space in Fundspace, from Home to Success"
            />
          </Reveal>
        </header>

        {/* ── The problem ──────────────────────────────── */}
        <Chapter id="problem" title="Money is spread across too many apps.">
          <div className="grid gap-4 md:grid-cols-[1fr_1.3fr]">
            <Reveal>
              <Card tone="ink" className="h-full">
                <p className="text-6xl font-semibold tracking-tight">75%</p>
                <p className="mt-3 opacity-80">
                  of the friends I surveyed use more than one banking app to manage their money.
                </p>
                <p className="mt-6 text-sm opacity-50">A small survey with friends, August 2026.</p>
              </Card>
            </Reveal>
            <Reveal delay={0.08}>
              <ul className="h-full list-disc space-y-3 rounded-[24px] border border-line p-6 pl-10 leading-relaxed text-muted marker:text-faint sm:p-8 sm:pl-12">
                <li>Some track their spending by hand.</li>
                <li>Others use one app to save and another to budget.</li>
                <li>With money in so many places, nobody sees the whole picture.</li>
              </ul>
            </Reveal>
          </div>

          <div className="mt-14">
            <Statement eyebrow="How might we">
              How might we help people see and plan all their money{" "}
              <span className="text-faint">in one place?</span>
            </Statement>
          </div>
        </Chapter>

        {/* ── Who it's for ─────────────────────────────── */}
        <Chapter
          id="audience"
          title="Who it's for"
          lead="Nigerians whose money doesn't arrive as one neat monthly salary."
        >
          <Reveal>
            <ul className="max-w-2xl list-disc space-y-3 pl-5 marker:text-faint">
              {[
                ["Freelancers and side hustlers", "income that changes from month to month."],
                ["Family supporters", "people who help relatives and keep up with social obligations."],
                ["Renters", "saving all year for one big rent payment."],
                ["Everyday spenders", "feeling transport, food and rising prices."],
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
          lead="One wallet, like PiggyVest or Cowrywise. You move money in from any bank, sort it into Spaces, and send it out to any bank when you need it. Each Space has one job: a Budget that repeats, like monthly expenses, or a Savings goal with a target and a date, like rent."
        >
          <div className="grid items-stretch gap-4 md:grid-cols-[1.15fr_1fr]">
            <Reveal className="h-full">
              <div className="flex h-full items-center rounded-[24px] bg-[#F5F5F5] p-3 sm:p-6">
                <video
                  src={`${m}/space-card.mp4`}
                  poster={`${m}/space-card.jpg`}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="A House rent Space card filling up to 25 percent"
                  className="w-full rounded-[14px]"
                />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-[24px] bg-surface px-6 py-8 sm:px-8">
                <div className="grid grid-cols-2 gap-4">
                  <Phone name="home" alt="Fundspace Home" sizes="220px" />
                  <Phone name="spaces" alt="Fundspace Your Spaces" sizes="220px" />
                </div>
              </div>
            </Reveal>
          </div>
        </Chapter>

        {/* ── Key decisions ────────────────────────────── */}
        <Chapter id="decisions" title="Key decisions">
          <div className="grid gap-4 md:grid-cols-3">
            <Decision
              title="Analytics and Insights are separate."
              why="Analytics shows what happened. Insights helps you understand it and plan what to do next. Keeping them apart stops numbers and advice from blurring together."
              tradeoff="One more tab, so Insights sits in the middle of the nav as a raised button."
            />
            <Decision
              title="No green for money coming in."
              why="Amounts use + and − instead. Colour stays reserved for actions, so the screens stay calm even when a lot of money moves."
              tradeoff="It breaks a convention people are used to, so the + and − have to be easy to spot."
            />
            <Decision
              title="Neutral grey instead of blue-white."
              why="The first background had a blue tint. I moved every screen to a neutral grey and used soft shadows for depth, so the screens feel calmer and the money stands out."
            />
          </div>
        </Chapter>

        {/* ── Iteration ────────────────────────────────── */}
        <Chapter
          id="iteration"
          title="Iteration"
          lead="I designed the first draft myself, then refined it with AI. The structure and copy stayed mine; the look and feel changed."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                label: "Home",
                before: "draft-home",
                after: "home",
                why: "The folder-shaped wallet read like a file, not money, so I centred the balance on a plain background.",
              },
              {
                label: "Your Spaces",
                before: "draft-spaces",
                after: "spaces",
                why: "The card tucked behind each Space added noise, so cards became a faint tint with a ruler-style progress bar.",
              },
            ].map((p, i) => (
              <Reveal key={p.label} delay={i * 0.08}>
                <figure className="rounded-[24px] bg-surface px-5 pb-6 pt-8 sm:px-8">
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <Phone name={p.before} alt={`${p.label}, first draft`} sizes="200px" />
                      <p className="mt-3 text-center text-sm text-faint">First draft</p>
                    </div>
                    <div>
                      <Phone name={p.after} alt={`${p.label}, final`} sizes="200px" />
                      <p className="mt-3 text-center text-sm font-medium">Final</p>
                    </div>
                  </div>
                  <figcaption className="mt-5 text-center">
                    <span className="font-medium">{p.label}</span>
                    <span className="mx-auto mt-2 block max-w-sm text-sm leading-relaxed text-muted">{p.why}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <div className="mt-16">
            <Eyebrow>What didn&apos;t work</Eyebrow>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">
              I planned a Transactions page and an Insights page as two separate tabs. Then I
              realised transactions don&apos;t need their own page: each Space already shows what
              went in and out of it. My research pointed to Insights as the more useful tab, because
              it shows how your money has done over time. So the tab went to Insights, and
              transactions moved into each Space.
            </p>
            <Reveal className="mt-8">
              <div className="rounded-[24px] bg-surface px-5 pb-6 pt-8"><div className="mx-auto grid max-w-md grid-cols-2 gap-4 sm:gap-8">
                {[
                  { name: "detail-budget", alt: "A Space with its own transactions", label: "Transactions, inside each Space" },
                  { name: "insights", alt: "Insights", label: "Insights, in the tab bar" },
                ].map((p) => (
                  <figure key={p.name}>
                    <Phone name={p.name} alt={p.alt} sizes="240px" />
                    <figcaption className="mt-3 text-center text-sm text-muted">{p.label}</figcaption>
                  </figure>
                ))}
              </div></div>
            </Reveal>
          </div>
        </Chapter>

        {/* ── Final screens ────────────────────────────── */}
        <Chapter id="screens" title="Final screens">
          <div className="space-y-16">
            <figure className="space-y-5">
              <p className="font-medium">Splash</p>
              <Clip src={`${m}/splash.mp4`} poster={`${m}/splash.jpg`} label="Fundspace splash screen animation" />
            </figure>

            <figure className="space-y-5">
              <p className="font-medium">Onboarding</p>
              <Clip
                src={`${m}/onboarding.mp4`}
                poster={`${m}/onboarding.jpg`}
                label="Fundspace onboarding: splash and three intro screens"
              />
              <PhoneGrid
                cols={4}
                items={[
                  { name: "ob-splash", alt: "Splash" },
                  { name: "ob-1", alt: "Intro: Before you spend, make a plan" },
                  { name: "ob-2", alt: "Intro: Give every naira a place to go" },
                  { name: "ob-3", alt: "Intro: A little guidance goes a long way" },
                ]}
              />
            </figure>

            <figure className="space-y-5">
              <p className="font-medium">Getting to know you</p>
              <PhoneGrid
                cols={6}
                tone="dark"
                items={["q1", "q2", "q3", "q4", "q5", "q6"].map((q, i) => ({
                  name: q,
                  alt: `Onboarding question ${i + 1}`,
                }))}
              />
            </figure>

            <figure className="space-y-5">
              <p className="font-medium">Home and Spaces</p>
              <PhoneRow
                items={[
                  { name: "detail-savings", alt: "Space detail, savings" },
                  { name: "spaces", alt: "Your Spaces" },
                  { name: "home", alt: "Home" },
                  { name: "detail-budget", alt: "Space detail, budget" },
                  { name: "profile", alt: "Profile" },
                ]}
              />
            </figure>

            <figure className="space-y-5">
              <p className="font-medium">Create a Space</p>
              <Flow
                steps={[
                  { name: "create-type", alt: "Choose Budget or Savings" },
                  { name: "create-savings", alt: "Savings form" },
                  { name: "confirm-savings", alt: "Check and confirm" },
                  { name: "confirm-loading", alt: "Creating your Space" },
                  { name: "confirm-success", alt: "Success" },
                ]}
              />
              <PhoneGrid
                cols={2}
                items={[
                  { name: "create-budget", alt: "Budget form" },
                  { name: "confirm-budget", alt: "Check and confirm, budget" },
                ]}
              />
            </figure>

            <figure className="space-y-5">
              <p className="font-medium">Add money</p>
              <Flow
                steps={[
                  { name: "add", alt: "Add money" },
                  { name: "add-source", alt: "Choose source" },
                  { name: "add-success", alt: "Success" },
                ]}
              />
            </figure>

            <figure className="space-y-5">
              <p className="font-medium">Send money</p>
              <PhoneGrid
                cols={3}
                items={[
                  { name: "send", alt: "Recipient" },
                  { name: "send-confirm", alt: "Confirm transfer" },
                  { name: "send-success", alt: "Success" },
                ]}
              />
            </figure>

            <figure className="space-y-5">
              <p className="font-medium">Analytics</p>
              <PhoneGrid
                cols={3}
                items={[
                  { name: "analytics", alt: "Analytics overview" },
                  { name: "analytics-budget", alt: "Analytics, budget" },
                  { name: "analytics-savings", alt: "Analytics, savings" },
                ]}
              />
            </figure>

            <figure className="space-y-5">
              <p className="font-medium">Insights</p>
              <PhoneGrid
                cols={1}
                items={[
                  { name: "insights", alt: "Insights conversation" },
                ]}
              />
            </figure>

            <figure className="space-y-5">
              <Wall names={allScreens} />
            </figure>
          </div>
        </Chapter>

        {/* ── Design system ────────────────────────────── */}
        <section id="system" className="pt-24 sm:pt-32">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              ["01-wallet", "Wallet card"],
              ["02-spending-incoming", "Spending and incoming payment"],
              ["03-spaces", "Space cards"],
              ["06-success", "Success"],
              ["07-brand", "Logo"],
              ["08-buttons", "Buttons"],
            ].map(([f, alt]) => (
              <Image
                key={f}
                src={`${m}/tiles/${f}.webp`}
                alt={alt}
                width={1000}
                height={1000}
                sizes="(min-width: 1100px) 210px, 46vw"
                className="aspect-square w-full rounded-[16px] object-cover"
              />
            ))}
          </div>
        </section>

        {/* ── Working with AI ──────────────────────────── */}
        <Chapter id="ai" title="Working with AI">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <Eyebrow>What AI did</Eyebrow>
              <ul className="mt-4 space-y-3 leading-relaxed text-muted">
                <li>Refined the screens from my first draft</li>
                <li>Gathered references for the visual direction</li>
                <li>Helped me build the animations and this site in code</li>
              </ul>
            </Card>
            <Card tone="ink">
              <Eyebrow>What I decided</Eyebrow>
              <ul className="mt-4 space-y-3 leading-relaxed opacity-80">
                <li>The product, the flows and the copy</li>
                <li>Every visual direction, and what to reject</li>
                <li>The rules for colour, amounts and depth</li>
                <li>Which animations made it</li>
              </ul>
            </Card>
          </div>
        </Chapter>

        {/* ── Reflection ───────────────────────────────── */}
        <Chapter id="reflection" title="Reflection">
          <div className="space-y-6">
            <Note label="What I learned">
              How to turn an idea in my head into UX patterns and flows that let people get things
              done without friction, and how to keep a product easy to use while still making it
              visually appealing, so managing money feels a little fun.
            </Note>
            <Note label="Next">
              Test with the people from my survey. Can they set up a Space without help? Do the
              Insights feel trustworthy?
            </Note>
            <Note label="Still to design">Dark mode, empty and error states, and the final look of Insights.</Note>
          </div>
        </Chapter>

        {/* ── Next project ─────────────────────────────── */}
        <Link
          href="/work/learnflo"
          className="group mt-28 flex items-center justify-between gap-6 rounded-[28px] bg-surface p-8 sm:p-10"
        >
          <div>
            <p className="text-sm text-faint">Next project</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight">LearnFlo</p>
          </div>
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line transition-all group-hover:rotate-45 group-hover:bg-ink group-hover:text-bg">
            <ArrowIcon />
          </span>
        </Link>
      </main>
    </div>
  );
}
