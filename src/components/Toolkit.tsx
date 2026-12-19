import { capabilities, type CapabilityMode } from "@/lib/data";
import Reveal from "./Reveal";

const modeClass: Record<CapabilityMode, string> = {
  Shipped: "badge-live",
  Working: "badge-built",
  Learning: "badge-progress",
};

export default function Toolkit() {
  return (
    <section id="toolkit" data-stop="02" className="stop relative lg:min-h-[155vh]">
      <span data-sky="0.27" className="sky-mark top-0" aria-hidden="true" />
      <span data-sky="0.47" className="sky-mark bottom-0" aria-hidden="true" />

      <div className="stop-stage relative">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8">
          <Reveal className="lg:max-w-[540px] xl:max-w-[620px]">
            <article className="card">
              <div className="card-head">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="shrink-0 text-coral">Stop 02</span>
                  <span className="text-ink/35">/</span>
                  <span className="truncate">Under the hood</span>
                </span>
                <span className="shrink-0 text-mute">07 areas</span>
              </div>

              <div className="px-5 py-5 sm:px-[30px] sm:py-6">
                <p className="eyebrow text-mute">The toolkit</p>
                <h2 className="mt-2 font-display text-[clamp(1.9rem,3.3vw,2.75rem)] font-normal leading-[1.02] tracking-[-0.02em]">
                  What&rsquo;s <span className="accent text-coral">under the hood.</span>
                </h2>
                <p className="mt-2 max-w-[31rem] text-[13.5px] leading-[1.6] text-ink-2/85">
                  Tools I&rsquo;ve shipped with, tools I use daily and tools I&rsquo;m still
                  learning — labelled honestly, no inflation.
                </p>

                <ul className="mt-3.5 border-t border-ink/20">
                  {capabilities.map((c) => (
                    <li
                      key={c.no}
                      className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 border-b border-dashed border-ink/20 py-2 sm:gap-x-4"
                    >
                      <span className="font-mono text-[9.5px] leading-none tracking-[0.12em] text-coral">
                        {c.no}
                      </span>
                      <div className="min-w-0 flex-1 basis-0">
                        <p className="font-display text-[17.5px] leading-[1.18] tracking-[-0.01em] sm:text-[18.5px]">
                          {c.area}
                        </p>
                        <p className="mt-1 font-mono text-[8.5px] uppercase leading-[1.6] tracking-[0.08em] text-ink-2/80">
                          {c.tools}
                          <span className="hidden text-mute sm:inline"> — {c.evidence}</span>
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-mute sm:hidden">
                          {c.evidence}
                        </p>
                      </div>
                      <span className={`badge ${modeClass[c.mode]}`}>
                        <span className="badge-dot" aria-hidden="true" />
                        {c.mode}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
