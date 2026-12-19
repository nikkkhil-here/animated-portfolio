import { caseStudyUrl, type Project } from "@/lib/data";
import { ArrowUpRight, Github } from "./Icons";
import StatusBadge from "./StatusBadge";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card">
      <div className="card-head">
        <span className="flex min-w-0 items-center gap-2">
          <span className="shrink-0 text-coral">Stop {project.index}</span>
          <span className="text-ink/35">/</span>
          <span className="truncate">{project.kind}</span>
        </span>
        <span className="hidden shrink-0 text-mute sm:inline">{project.timeline}</span>
      </div>

      <div className="px-5 py-6 sm:px-[30px] sm:py-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1 basis-0">
            <h3 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.02] tracking-[-0.02em]">
              {project.title}
            </h3>
            <p className="accent mt-1.5 text-[19px] leading-snug text-coral sm:text-[21px]">
              {project.tagline}
            </p>
          </div>
          <StatusBadge status={project.status} className="mt-2" />
        </div>

        <p className="mt-4 text-[15px] leading-[1.66] text-ink-2/90">{project.detail}</p>

        <div className="mt-5 border-t border-dashed border-ink/25 pt-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-mute">
            On this stop
          </p>
          <ul className="mt-2.5 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
            {project.built.map((item) => (
              <li key={item} className="flex gap-2 text-[13px] leading-snug text-ink-2/85">
                <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-coral" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-1.5">
          {project.stack.map((tool) => (
            <span key={tool} className="chip">
              {tool}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-3">
          {project.links.length > 0 ? (
            project.links.map((link, i) =>
              i === 0 ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  <Github className="h-3.5 w-3.5" />
                  {link.label}
                </a>
              ),
            )
          ) : (
            <p className="text-[12.5px] leading-snug text-mute">{project.note}</p>
          )}
          <a
            href={caseStudyUrl(project.id)}
            target="_blank"
            rel="noreferrer"
            className="link-quiet inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink"
          >
            Full case study
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </article>
  );
}
