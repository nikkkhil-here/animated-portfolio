"use client";

import { useEffect, useState } from "react";
import { stops } from "@/lib/data";

export default function JourneyNav() {
  const [active, setActive] = useState<string>("00");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const scrollY = window.scrollY;
      const docH = document.documentElement.scrollHeight;
      const max = Math.max(1, docH - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, scrollY / max)));

      const line = scrollY + window.innerHeight * 0.42;
      let current: string = stops[0].no;
      for (const s of stops) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (line >= top - 4) current = s.no;
      }
      if (scrollY + window.innerHeight >= docH - 4) current = stops[stops.length - 1].no;
      setActive((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const current = stops.find((s) => s.no === active) ?? stops[0];

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ink text-paper">
      <div className="relative mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 px-3 sm:gap-3 sm:px-7">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2 sm:gap-2.5"
          aria-label="Nikhil Nandakumar — back to the start"
        >
          <span className="grid h-7 w-7 place-items-center rounded-[6px] bg-gold font-display text-[17px] font-semibold leading-none text-ink">
            N
          </span>
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap text-[12px] font-semibold tracking-[-0.01em] text-paper sm:text-[13px]">
              Nikhil Nandakumar
            </span>
            <span className="mt-1 hidden font-mono text-[8px] uppercase tracking-[0.22em] text-paper/55 sm:block">
              Animated portfolio
            </span>
          </span>
        </a>

        <p className="pointer-events-none absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/60 lg:flex">
          <span className="text-gold">{current.no}</span>
          <span className="h-px w-5 bg-paper/30" />
          <span>{current.title}</span>
        </p>

        <nav aria-label="Journey stops">
          <ul className="flex items-center gap-0 sm:gap-1">
            {stops.map((s) => {
              const isActive = s.no === active;
              const passed = s.no < active;
              return (
                <li key={s.no}>
                  <a
                    href={`#${s.id}`}
                    aria-current={isActive ? "true" : undefined}
                    aria-label={`Stop ${s.no} — ${s.nav}`}
                    title={`${s.no} — ${s.nav}`}
                    className={`relative flex h-9 w-7 flex-col items-center justify-center rounded-full font-mono text-[10px] tracking-[0.08em] transition-colors sm:w-9 ${
                      isActive
                        ? "text-gold"
                        : passed
                          ? "text-paper/75 hover:text-paper"
                          : "text-paper/45 hover:text-paper"
                    }`}
                  >
                    <span>{s.no}</span>
                    <span
                      className={`absolute bottom-1 h-[3px] rounded-full transition-all ${
                        isActive
                          ? "w-3.5 bg-gold"
                          : passed
                            ? "w-1 bg-paper/45"
                            : "w-1 bg-paper/20"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[2.5px] bg-paper/10">
        <div
          className="h-full bg-gradient-to-r from-gold via-[#f08b4b] to-coral transition-[width] duration-100 ease-linear"
          style={{ width: `${(progress * 100).toFixed(2)}%` }}
        />
      </div>
    </header>
  );
}
