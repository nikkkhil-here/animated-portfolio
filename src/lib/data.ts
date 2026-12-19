export const site = {
  name: "Nikhil Nandakumar",
  role: "AI Engineer in Training",
  location: "Vadodara, Gujarat, India",
  email: "nikhilnandakumar.18@gmail.com",
  github: "https://github.com/nikkkhil-here",
  githubHandle: "github.com/nikkkhil-here",
  linkedin: "https://www.linkedin.com/in/nikhil-nandakumar",
  linkedinHandle: "linkedin.com/in/nikhil-nandakumar",
  resume: "/Nikhil_Nandakumar_CV.pdf",
} as const;

export type Education = {
  period: string;
  degree: string;
  school: string;
  metric: string;
  status?: string;
};

export const education: Education[] = [
  {
    period: "2023 — 2027",
    degree: "B.Tech in Computer Science Engineering",
    school: "ITM (SLS) University",
    metric: "CGPA 7.66 / 10",
    status: "Pursuing",
  },
  {
    period: "Completed",
    degree: "Senior Secondary (Class XII)",
    school: "Shree Narayan Vidyalaya",
    metric: "63%",
  },
];

export const overviewParagraphs = [
  "I'm a Computer Science Engineering student at ITM (SLS) University in Vadodara, graduating in 2027. My strongest instinct is to learn by building the whole thing — the interface, the data, the deployment and the small details that make it usable.",
  "So far that has meant a 14-page live website for an industrial utility consultancy, a Flutter task app built around focus, and an ongoing NLP experiment turning plain text into LinkedIn-style posts. Different stacks, same loop: scope it, build it, ship it, learn from it.",
  "I'm now pointing that loop toward applied AI — learning how models are prepared, evaluated and wrapped into products people can actually use. I'm looking for an internship or entry-level role where I can do that with people who ship.",
] as const;

export const stats = [
  { value: "01", label: "Live client project" },
  { value: "14", label: "Pages shipped" },
  { value: "03", label: "Projects in this card" },
  { value: "7.66", label: "CGPA / 10" },
] as const;

export type CapabilityMode = "Shipped" | "Working" | "Learning";

export type Capability = {
  no: string;
  area: string;
  tools: string;
  evidence: string;
  mode: CapabilityMode;
};

export const capabilities: Capability[] = [
  {
    no: "01",
    area: "Web delivery",
    tools: "HTML5 · CSS3 · JavaScript · Bootstrap",
    evidence: "Apex Utility — live client site",
    mode: "Shipped",
  },
  {
    no: "02",
    area: "Mobile",
    tools: "Flutter · Dart · Shared Preferences",
    evidence: "Minimal Todo — built",
    mode: "Shipped",
  },
  {
    no: "03",
    area: "Applied NLP",
    tools: "Python · custom CSV · Google Colab",
    evidence: "Text-to-LinkedIn — in progress",
    mode: "Learning",
  },
  {
    no: "04",
    area: "Foundations",
    tools: "Java · C++ · Python",
    evidence: "B.Tech coursework",
    mode: "Working",
  },
  {
    no: "05",
    area: "Interface",
    tools: "React · Next.js · Tailwind CSS",
    evidence: "This site",
    mode: "Learning",
  },
  {
    no: "06",
    area: "Delivery",
    tools: "Git · GitHub · Vercel · DNS",
    evidence: "Client deployment & this site",
    mode: "Working",
  },
  {
    no: "07",
    area: "Integrations",
    tools: "On-page SEO · WhatsApp enquiry flows",
    evidence: "Apex Utility",
    mode: "Shipped",
  },
];

export type EvalStatus = "Live" | "Built" | "In progress";

export type Project = {
  id: string;
  index: string;
  title: string;
  kind: string;
  timeline: string;
  status: EvalStatus;
  tagline: string;
  summary: string;
  detail: string;
  overview: string;
  built: string[];
  note: string;
  stack: string[];
  links: { label: string; href: string; kind: "live" | "github" }[];
  run: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    id: "apex-utility",
    index: "01",
    title: "Apex Utility",
    kind: "Business website · Client project",
    timeline: "Jun — Aug 2025",
    status: "Live",
    tagline: "Delivered end to end.",
    summary: "A complete business website, delivered end to end.",
    detail:
      "A 14-page responsive site for an industrial utility consultancy offering boiler, water treatment, cooling tower and air compressor services. I owned the build from first layout to live deployment, including WhatsApp enquiry flows and on-page SEO.",
    overview:
      "Apex Utility is an industrial utility consultancy offering boiler, water treatment, cooling tower and air compressor services. They needed a complete website that explained the services clearly and turned visitors into enquiries — without adding a backend or email server.",
    built: [
      "Designed and developed 14 responsive pages covering services, company and contact.",
      "Integrated WhatsApp contact and enquiry flows across every page — no backend or email server needed.",
      "Handled end-to-end delivery: domain, hosting and deployment.",
      "Implemented on-page SEO to improve visibility on Google Search.",
    ],
    note: "Live since 2025 at apexutility.in.",
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap", "AOS.js"],
    links: [
      { label: "Visit live site", href: "https://apexutility.in", kind: "live" },
      {
        label: "View on GitHub",
        href: "https://github.com/nikkkhil-here/Apex_utility",
        kind: "github",
      },
    ],
    run: [
      { label: "pages", value: "14 responsive" },
      { label: "deploy", value: "live · 2025" },
      { label: "enquiry", value: "WhatsApp flow" },
      { label: "seo", value: "on-page" },
    ],
  },
  {
    id: "minimal-todo",
    index: "02",
    title: "Minimal Todo",
    kind: "Mobile application",
    timeline: "Flutter · Dart",
    status: "Built",
    tagline: "Focus, by design.",
    summary: "A focused, dark-first task manager.",
    detail:
      "A task-management app built with Flutter that keeps daily planning simple — priorities, reminders and progress, all stored locally on the device. Offline by design, with scheduled notifications and timezone support.",
    overview:
      "A task-management app built with Flutter that keeps daily planning simple — priorities, reminders and progress, all stored locally on the device. Offline by design, with scheduled local notifications and timezone support.",
    built: [
      "Low, Medium and High priorities, with high-priority tasks surfaced first.",
      "Reminders, countdowns and scheduled local notifications with timezone support.",
      "Progress tracking inside a clean, minimal dark interface.",
      "Local data persistence with Shared Preferences — offline by design.",
    ],
    note: "Built as a personal project. No public build link yet — happy to walk through it.",
    stack: ["Flutter", "Dart", "Shared Preferences", "Local Notifications"],
    links: [],
    run: [
      { label: "platform", value: "Flutter / Dart" },
      { label: "storage", value: "local · offline" },
      { label: "priority", value: "3 levels" },
      { label: "reminders", value: "scheduled" },
    ],
  },
  {
    id: "text-to-linkedin-generator",
    index: "03",
    title: "Text-to-LinkedIn Generator",
    kind: "NLP / AI learning project",
    timeline: "Ongoing · Experiment",
    status: "In progress",
    tagline: "Still in training.",
    summary: "Turning plain text into LinkedIn-style posts.",
    detail:
      "A learning project exploring the NLP workflow end to end — preparing a custom CSV dataset, studying text preprocessing, and experimenting with small text-generation models in Google Colab. Presented honestly as work in progress.",
    overview:
      "A learning project exploring the NLP workflow end to end — from preparing a custom dataset to experimenting with small text-generation models in Google Colab. The goal is simple: understand what happens between raw text and a generated post.",
    built: [
      "Preparing a custom CSV dataset of raw text and LinkedIn-style posts.",
      "Exploring text preprocessing and dataset structure.",
      "Learning the fundamentals of model training.",
      "Experimenting with generated posts — presented honestly as work in progress.",
    ],
    note: "No public link yet — presented honestly as work in progress.",
    stack: ["Python", "Custom CSV dataset", "Google Colab", "NLP"],
    links: [],
    run: [
      { label: "stage", value: "dataset prep" },
      { label: "runtime", value: "Google Colab" },
      { label: "input", value: "custom CSV" },
      { label: "status", value: "training…" },
    ],
  },
];

export const runtime = [
  { label: "Based in", value: "Vadodara, Gujarat, India" },
  { label: "Timezone", value: "IST · UTC +5:30" },
  { label: "Languages", value: "English · Hindi · Gujarati · Malayalam" },
  { label: "Leadership", value: "Senior Event Management Lead, HexSociety" },
  { label: "Availability", value: "Internship / entry-level" },
] as const;

export const principles = [
  {
    title: "Evidence over adjectives.",
    text: "A live URL says more than a skills list. Every claim on this card points to something you can open, read or run — and where there's nothing yet, it says so.",
  },
  {
    title: "Finish the last 10%.",
    text: "A demo becomes a product at deployment, edge cases and the moment someone else can use it without you in the room. That last stretch is the part I care about.",
  },
  {
    title: "Stay in the loop.",
    text: "I share work early, ask specific questions and treat feedback as training signal, not criticism. The fastest way to improve is to let other people see the work.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Animated portfolio (scroll-driven journey)                          */
/* ------------------------------------------------------------------ */

export const modelCardUrl = "https://ai-engineer-portfolio-ten-kohl.vercel.app/";
export const repoUrl = "https://github.com/nikkkhil-here/animated-portfolio";

export function caseStudyUrl(id: string) {
  return `${modelCardUrl}work/${id}`;
}

export const stops = [
  { no: "00", id: "top", nav: "Depart", title: "Golden hour" },
  { no: "01", id: "driver", nav: "Driver", title: "The driver" },
  { no: "02", id: "toolkit", nav: "Toolkit", title: "Under the hood" },
  { no: "03", id: "stops", nav: "Stops", title: "The stops" },
  { no: "04", id: "log", nav: "Road log", title: "Training miles" },
  { no: "05", id: "contact", nav: "Sunrise", title: "The next stop" },
] as const;

export const driverParagraphs = [
  "I'm a Computer Science Engineering student at ITM (SLS) University in Vadodara, graduating in 2027. My strongest instinct is to learn by building the whole thing — the interface, the data, the deployment and the small details that make it usable.",
  "So far that has meant a live 14-page website for an industrial utility consultancy, a Flutter task app built around focus, and an ongoing NLP experiment turning plain text into LinkedIn-style posts. Different stacks, same loop: scope it, build it, ship it, learn from it — now pointed toward applied AI.",
] as const;

export const driverQuote =
  "I'm early in my career. The honest pitch is simple: I learn fast, I finish things, and I care whether the result is useful.";

export const sunriseParagraph =
  "I'm looking for an internship or entry-level role where I can point that loop at applied AI — preparing models, evaluating them, and wrapping them into products people actually use. If that sounds like your team, let's talk.";
