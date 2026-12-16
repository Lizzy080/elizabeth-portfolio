// Everything personal lives here, so links and copy change in one place.

export const person = {
  name: "Elizabeth Adeshina",
  firstName: "Elizabeth",
  role: "Product Designer",
  email: "lizzieadeshina@gmail.com",
  photo: "/media/elizabeth.jpg",
  // Contra is left out for now; add { label: "Contra", href: "..." } here later.
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/elizabethadeshina" },
    { label: "X", href: "https://x.com/lizzieadeshina" },
  ],
};

export const mailto = `mailto:${person.email}?subject=${encodeURIComponent(
  "Hi Elizabeth, let's talk",
)}`;

export type Project = {
  slug: string;
  name: string;
  kind: string;
  oneLiner: string;
  platform: string;
  tags: string[];
  video: string;
  poster: string;
  /** "framed": video sits inside the tile like a screen. "fill": video covers the tile (cropped). */
  thumb: "framed" | "fill";
  /** Short, scannable summary used on the case study page until the full story is in. */
  summary: { label: string; text: string }[];
};

export const projects: Project[] = [
  {
    slug: "fundspace",
    name: "Fundspace",
    kind: "Personal finance · Mobile app",
    oneLiner: "Give every naira a place to go. Money organised into Spaces for budgets and goals.",
    platform: "iOS / Android",
    tags: ["Self-initiated", "Fintech", "AI insights"],
    video: "/media/fundspace-thumb.mp4",
    poster: "/media/fundspace-thumb.jpg",
    thumb: "fill",
    summary: [
      {
        label: "Problem",
        text: "Money is spread across banking, savings and budgeting apps, so it is hard to see the bigger picture.",
      },
      {
        label: "Research",
        text: "A small survey with friends (August 2026): 75% of respondents used different banking apps to manage their money.",
      },
      {
        label: "Solution",
        text: "Spaces for budgets and savings goals, Analytics for what happened, and AI Insights for what it might mean, built for Nigerian realities.",
      },
      {
        label: "My role",
        text: "Personal concept. I designed the first draft, then refined it with AI as my design partner.",
      },
    ],
  },
  {
    slug: "learnflo",
    name: "LearnFlo",
    kind: "AI learning discovery · Web",
    oneLiner:
      "Describe what you want to learn. Get 3 videos picked for you, not a wall of results.",
    platform: "Web",
    tags: ["Self-initiated", "AI product", "Design system"],
    video: "/media/learnflo-thumb.mp4",
    poster: "/media/learnflo-thumb.jpg",
    thumb: "framed",
    summary: [
      {
        label: "Problem",
        text: "Learners lose their evenings searching and sampling YouTube videos that turn out to be the wrong level or the wrong angle.",
      },
      {
        label: "Insight",
        text: "They love YouTube's format and hate its search. So LearnFlo competes with YouTube search, not with course platforms.",
      },
      {
        label: "Solution",
        text: "AI reads your goal, shows what it understood, and picks at most 3 videos, each with a reason. A learner community adds the human side.",
      },
      {
        label: "My role",
        text: "Solo product designer: framing, UX, UI, design system, prototype and a coded build.",
      },
    ],
  },
];

export const process = [
  { title: "Spot the problem", text: "I notice friction in things people use every day, then ask who it costs and why.", ai: false },
  { title: "Research what exists", text: "Look at how similar products handle it, and gather references for the visual direction.", ai: true },
  { title: "Check it with people", text: "A quick survey with people around me, to make sure the problem isn't just mine.", ai: false },
  { title: "Wireframe with AI", text: "AI helps me explore many directions fast. I keep the ones that hold up.", ai: true },
  { title: "Design the solution", text: "Screens, flows and a design system, with the business goal in view the whole time.", ai: false },
  { title: "Critique and iterate", text: "Step back, critique each version, change what doesn't hold up. User testing is my next step.", ai: false },
];
