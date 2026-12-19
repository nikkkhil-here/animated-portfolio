import type { CSSProperties } from "react";
import { education, principles, runtime } from "@/lib/data";
import Reveal from "./Reveal";

const offRoadRows = runtime.filter((row) => row.label !== "Timezone");

export default function RoadLog() {
  return (
    <section id="log" data-stop="04" className="relative">
      {/* Slide A — education + off the road */}
      <article className="stop relative lg:min-h-[140vh]">
        <span data-sky="0.80" className="sky-mark top-0" aria-hidden="true" />
        <span data-sky="0.855" className="sky-mark bottom-0" aria-hidden="true" />

        <div
          className="stop-stage stop-stage--stack relative"
          style={{ "--stack-offset": "0px" } as CSSProperties}
        >
          <div className="mx-auto w-full max-w-[1440px] px-4 py-3 sm:px-8 sm:py-4 lg:py-0">
            <Reveal className="lg:max-w-[540px] xl:max-w-[620px]">
              <article className="card">
                <div className="card-head">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="shrink-0 text-coral">Stop 04</span>
                    <span className="text-ink/35">/</span>
                    <span className="truncate">Road log</span>
                  </span>
                  <span className="shrink-0 text-mute">Training miles</span>
                </div>

                <div className="px-5 py-6 sm:px-[30px] sm:py-7">
                  <p className="eyebrow text-mute">Odometer</p>
                  <h2 className="mt-2.5 font-display text-[clamp(2rem,3.6vw,2.9rem)] font-normal leading-[1.02] tracking-[-0.02em]">
                    Miles <span className="accent text-coral">so far.</span>
                  </h2>

                  <div className="mt-5 border-t border-ink/20">
                    {education.map((item) => (
                      <div
                        key={item.degree}
                        className="grid gap-x-5 gap-y-1 border-b border-dashed border-ink/20 py-3.5 sm:grid-cols-[104px_1fr]"
                      >
                        <span className="pt-1 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.12em] text-coral">
                          {item.period}
                        </span>
                        <div>
                          <p className="font-display text-[19px] leading-[1.2] tracking-[-0.01em]">
                            {item.degree}
                          </p>
                          <p className="mt-1 text-[13px] leading-snug text-ink-2/80">
                            {item.school}{" "}
                            <span className="text-mute">· {item.metric}</span>
                            {item.status ? (
                              <span className="badge badge-progress ml-2 align-[1px]">
                                <span className="badge-dot" aria-hidden="true" />
                                {item.status}
                              </span>
                            ) : null}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="eyebrow mt-5 text-mute">Off the road</p>
                  <dl className="mt-2 grid gap-x-5 gap-y-2 sm:grid-cols-[104px_1fr]">
                    {offRoadRows.map((row) => (
                      <div key={row.label} className="contents">
                        <dt className="font-mono text-[9.5px] uppercase leading-[1.7] tracking-[0.12em] text-mute">
                          {row.label}
                        </dt>
                        <dd className="text-[13.5px] leading-[1.55] text-ink-2/90">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </article>

      {/* Slide B — rules of the road */}
      <article className="stop relative lg:min-h-[122vh]">
        <span data-sky="0.855" className="sky-mark top-0" aria-hidden="true" />
        <span data-sky="0.90" className="sky-mark bottom-0" aria-hidden="true" />

        <div
          className="stop-stage stop-stage--stack relative"
          style={{ "--stack-offset": "16px" } as CSSProperties}
        >
          <div className="mx-auto w-full max-w-[1440px] px-4 py-3 sm:px-8 sm:py-4 lg:py-0">
            <Reveal className="lg:max-w-[540px] xl:max-w-[620px]">
              <article className="card">
                <div className="card-head">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="shrink-0 text-coral">Stop 04</span>
                    <span className="text-ink/35">/</span>
                    <span className="truncate">Road log</span>
                  </span>
                  <span className="shrink-0 text-mute">Rules of the road</span>
                </div>

                <div className="px-5 py-6 sm:px-[30px] sm:py-7">
                  <p className="eyebrow text-mute">How I work</p>
                  <h2 className="mt-2.5 font-display text-[clamp(1.9rem,3.3vw,2.7rem)] font-normal leading-[1.02] tracking-[-0.02em]">
                    Three rules I <span className="accent text-coral">drive by.</span>
                  </h2>

                  <ol className="mt-5 border-t border-ink/20">
                    {principles.map((principle, i) => (
                      <li
                        key={principle.title}
                        className="grid grid-cols-[auto_1fr] gap-x-4 border-b border-dashed border-ink/20 py-3.5"
                      >
                        <span className="mt-[3px] font-mono text-[9.5px] tracking-[0.12em] text-coral">
                          0{i + 1}
                        </span>
                        <div>
                          <p className="font-display text-[19px] leading-[1.2] tracking-[-0.01em]">
                            {principle.title}
                          </p>
                          <p className="mt-1.5 text-[13.5px] leading-[1.62] text-ink-2/85">
                            {principle.text}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </article>
    </section>
  );
}
