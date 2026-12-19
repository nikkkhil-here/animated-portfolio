import type { Metadata } from "next";
import { ArrowRight } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Wrong turn",
};

export default function NotFound() {
  return (
    <main className="relative z-10 grid min-h-screen place-items-center px-5 text-ink">
      <div className="w-full max-w-lg">
        <p className="eyebrow text-ink/60">Wrong turn · 404</p>
        <h1 className="mt-4 font-display text-[clamp(2.6rem,7vw,4.6rem)] leading-[0.95] tracking-[-0.025em]">
          This road isn&rsquo;t on <span className="accent text-coral">the map.</span>
        </h1>
        <p className="mt-5 max-w-md text-[15.5px] leading-[1.7] text-ink/80">
          The page you were looking for doesn&rsquo;t exist. The portfolio is one single road
          — head back to golden hour and start the drive again.
        </p>
        <a href="/" className="btn btn-primary mt-7">
          Back to the start
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </main>
  );
}
