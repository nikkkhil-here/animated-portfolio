import { ArrowDown } from "./Icons";

export default function Hero() {
  return (
    <section id="top" data-stop="00" className="relative min-h-[100svh] overflow-hidden">
      <span data-sky="0" className="sky-mark top-0" aria-hidden="true" />
      <span data-sky="0.07" className="sky-mark bottom-0" aria-hidden="true" />

      <div className="scene-copy relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col justify-between gap-10 px-5 pb-7 pt-24 sm:px-8 sm:pb-9 sm:pt-28 lg:pt-32">
        <div>
          <p
            className="hero-rise flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.2em]"
            style={{ animationDelay: "80ms" }}
          >
            <span aria-hidden="true">✳</span>
            <span>Animated portfolio</span>
            <span className="hairline hidden h-px w-8 sm:block" aria-hidden="true" />
            <span className="body">One long scroll · golden hour → sunrise</span>
          </p>

          <h1 className="mt-6 font-display text-[clamp(2.85rem,7.4vw,6.7rem)] font-normal leading-[0.93] tracking-[-0.025em] sm:mt-8">
            <span className="hero-rise block" style={{ animationDelay: "150ms" }}>
              Still in training.
            </span>
            <span className="hero-rise accent block" style={{ animationDelay: "270ms" }}>
              Already shipping.
            </span>
          </h1>

          <p
            className="hero-rise body mt-6 max-w-[30rem] text-[15px] leading-[1.68] sm:mt-7 sm:text-[17px]"
            style={{ animationDelay: "420ms" }}
          >
            <strong className="font-semibold">Nikhil Nandakumar</strong> — AI engineer in training
            in Vadodara. I build interfaces, data flows and small AI experiments, then ship them.
            This page is one long scroll: keep going and the sky changes with you.
          </p>

          <div
            className="hero-rise mt-7 flex flex-wrap items-center gap-x-5 gap-y-4"
            style={{ animationDelay: "540ms" }}
          >
            <a href="#driver" className="btn btn-hero">
              Start the engine
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
            <a
              href="#stops"
              className="link-quiet hidden font-mono text-[10px] uppercase tracking-[0.18em] sm:inline"
            >
              Skip to the work
            </a>
          </div>
        </div>

        <div
          className="hero-rise flex items-end justify-between gap-4"
          style={{ animationDelay: "780ms" }}
        >
          <p className="hidden font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.18em] body sm:block">
            Vadodara, IN · 22.31°N 73.18°E
            <br />
            6 stops · sunset → night → sunrise
          </p>
          <div className="scroll-cue flex flex-row items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.22em] body sm:ml-auto sm:flex-col sm:items-end sm:gap-1.5">
            <span>Scroll = drive</span>
            <ArrowDown className="h-4 w-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
