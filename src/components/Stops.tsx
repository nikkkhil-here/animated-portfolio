import type { CSSProperties } from "react";
import { projects } from "@/lib/data";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

// Sky keyframes for each project slide (t = 0 golden hour ... 1 sunrise).
const slides = [
  { from: "0.55", to: "0.63", offset: "0px" },
  { from: "0.63", to: "0.71", offset: "14px" },
  { from: "0.71", to: "0.80", offset: "28px" },
] as const;

export default function Stops() {
  return (
    <section id="stops" data-stop="03" className="relative">
      {/* Open chapter card on the night sky */}
      <div className="relative">
        <span data-sky="0.47" className="sky-mark top-0" aria-hidden="true" />
        <span data-sky="0.55" className="sky-mark bottom-0" aria-hidden="true" />

        <div className="mx-auto flex min-h-[78svh] w-full max-w-[1440px] flex-col justify-center px-5 pb-16 pt-28 sm:px-8 lg:min-h-[92svh] lg:pb-24 lg:pt-36">
          <div className="scene-copy max-w-[48rem]">
            <p
              className="hero-rise flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.2em]"
              style={{ animationDelay: "60ms" }}
            >
              <span aria-hidden="true">✳</span>
              <span>Stop 03 · The stops</span>
              <span className="hairline h-px w-8" aria-hidden="true" />
              <span className="body">After dark · three stops</span>
            </p>

            <h2 className="mt-5 font-display text-[clamp(2.6rem,6.6vw,5.6rem)] font-normal leading-[0.95] tracking-[-0.028em] sm:mt-6">
              <span className="hero-rise block" style={{ animationDelay: "140ms" }}>
                Night shift:
              </span>
              <span className="hero-rise accent block" style={{ animationDelay: "250ms" }}>
                things I&rsquo;ve shipped.
              </span>
            </h2>

            <p
              className="hero-rise body mt-6 max-w-[35rem] text-[15.5px] leading-[1.72] sm:text-[17px]"
              style={{ animationDelay: "400ms" }}
            >
              Three projects, three different stacks, one habit — finishing the last 10%. One
              is live for a real client, one is built and offline by design, and one is still
              learning in public. Scroll through each stop.
            </p>

            <div
              className="hero-rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[9.5px] uppercase tracking-[0.18em] body"
              style={{ animationDelay: "540ms" }}
            >
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#78d6a3]" aria-hidden="true" />
                Live client work
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full border border-cream/80" aria-hidden="true" />
                Built · personal
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#f08b6a]" aria-hidden="true" />
                In progress · honest
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Three sticky postcards */}
      {projects.map((project, i) => {
        const sky = slides[i] ?? slides[slides.length - 1];
        return (
          <article key={project.id} className="stop relative lg:min-h-[138vh]">
            <span data-sky={sky.from} className="sky-mark top-0" aria-hidden="true" />
            <span data-sky={sky.to} className="sky-mark bottom-0" aria-hidden="true" />

            <div
              className="stop-stage stop-stage--stack relative"
              style={{ "--stack-offset": sky.offset } as CSSProperties}
            >
              <div className="mx-auto w-full max-w-[1440px] px-4 py-3 sm:px-8 sm:py-4 lg:py-0">
                <Reveal className="lg:max-w-[540px] xl:max-w-[620px]">
                  <ProjectCard project={project} />
                </Reveal>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
