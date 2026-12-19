import { modelCardUrl, repoUrl, site, stops } from "@/lib/data";
import { ArrowUpRight, Github, Linkedin, Mail } from "./Icons";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-ink text-paper">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.25fr_0.7fr_1.2fr] md:gap-8 lg:gap-10">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2.5"
              aria-label="Nikhil Nandakumar — back to golden hour"
            >
              <span className="grid h-8 w-8 place-items-center rounded-[6px] bg-gold font-display text-[18px] font-semibold leading-none text-ink">
                N
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[14px] font-semibold tracking-[-0.01em] text-paper">
                  Nikhil Nandakumar
                </span>
                <span className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.22em] text-paper/50">
                  AI engineer in training
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-[25rem] text-[14px] leading-[1.72] text-paper/65">
              A scroll-driven road trip through my work — golden hour to sunrise, drawn live
              in one canvas. Still in training. Already shipping.
            </p>
            <p className="mt-4 font-mono text-[9.5px] uppercase tracking-[0.18em] text-paper/45">
              Vadodara, Gujarat, India · IST (UTC +5:30)
            </p>
          </div>

          <nav aria-label="Journey stops">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-gold">
              The route
            </p>
            <ul className="mt-4 space-y-2.5">
              {stops.map((s) => (
                <li key={s.no}>
                  <a
                    href={`#${s.id}`}
                    className="group inline-flex items-baseline gap-2.5 text-[14px] text-paper/75 transition-colors hover:text-paper"
                  >
                    <span className="font-mono text-[10px] text-paper/40 transition-colors group-hover:text-gold">
                      {s.no}
                    </span>
                    {s.nav}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-gold">
              Elsewhere
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-paper/75">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 [overflow-wrap:anywhere] transition-colors hover:text-paper"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-paper/50" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-paper"
                >
                  <Github className="h-3.5 w-3.5 text-paper/50" />
                  GitHub
                  <ArrowUpRight className="h-3 w-3 text-paper/40" />
                </a>
              </li>
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-paper"
                >
                  <Linkedin className="h-3.5 w-3.5 text-paper/50" />
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3 text-paper/40" />
                </a>
              </li>
              <li>
                <a
                  href={modelCardUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-paper"
                >
                  <ArrowUpRight className="h-3.5 w-3.5 text-paper/50" />
                  Human model card — sister site
                </a>
              </li>
              <li>
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-paper"
                >
                  <Github className="h-3.5 w-3.5 text-paper/50" />
                  Source on GitHub
                  <ArrowUpRight className="h-3 w-3 text-paper/40" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-paper/15 pt-6 font-mono text-[9.5px] uppercase tracking-[0.16em] text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Nikhil Nandakumar · Next.js, Tailwind CSS &amp; one canvas</p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-paper/70 transition-colors hover:text-gold"
          >
            Back to golden hour ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
