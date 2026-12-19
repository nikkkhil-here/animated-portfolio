import { driverParagraphs, driverQuote, site } from "@/lib/data";
import Reveal from "./Reveal";

export default function Driver() {
  return (
    <section id="driver" data-stop="01" className="stop relative lg:min-h-[165vh]">
      <span data-sky="0.07" className="sky-mark top-0" aria-hidden="true" />
      <span data-sky="0.27" className="sky-mark bottom-0" aria-hidden="true" />

      <div className="stop-stage relative">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8">
          <Reveal className="lg:max-w-[540px] xl:max-w-[610px]">
            <article className="card">
              <div className="card-head">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="shrink-0 text-coral">Stop 01</span>
                  <span className="text-ink/35">/</span>
                  <span className="truncate">The driver</span>
                </span>
                <span className="hidden shrink-0 text-mute sm:inline">Vadodara, IN</span>
              </div>

              <div className="px-5 py-6 sm:px-[30px] sm:py-8">
                <p className="eyebrow text-mute">Logbook · Entry 01</p>
                <h2 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.15rem)] font-normal leading-[1.02] tracking-[-0.02em]">
                  A student who <span className="accent text-coral">ships.</span>
                </h2>

                <div className="mt-5 space-y-3.5 text-[15px] leading-[1.68] text-ink-2/90">
                  {driverParagraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>

                <blockquote className="mt-6 border-l-2 border-coral pl-4">
                  <p className="font-display text-[19px] italic leading-[1.45] text-ink sm:text-[21px]">
                    &ldquo;{driverQuote}&rdquo;
                  </p>
                  <footer className="mt-2.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-mute">
                    — Nikhil Nandakumar · {site.role}
                  </footer>
                </blockquote>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
