import { site, sunriseParagraph } from "@/lib/data";
import CopyEmail from "./CopyEmail";
import { ArrowUpRight, Document, Github, Linkedin, Mail } from "./Icons";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" data-stop="05" className="stop relative lg:min-h-[175vh]">
      <span data-sky="0.90" className="sky-mark top-0" aria-hidden="true" />
      <span data-sky="0.965" className="sky-mark top-[55%]" aria-hidden="true" />
      <span data-sky="1" className="sky-mark bottom-0" aria-hidden="true" />

      <div className="stop-stage relative">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
          <div className="relative max-w-[56rem]">
            {/* Soft morning-mist wash so ink type stays crisp over sky and ridges */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-5 -inset-y-12 -z-10 rounded-[64px] bg-[radial-gradient(ellipse_at_center,rgba(251,242,223,0.9)_0%,rgba(251,242,223,0.76)_55%,rgba(251,242,223,0.34)_82%,rgba(251,242,223,0)_100%)] blur-2xl sm:-inset-x-8"
            />

            <Reveal>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/85">
                <span aria-hidden="true">☀</span>
                <span>Stop 05 · Sunrise</span>
                <span className="h-px w-8 bg-ink/40" aria-hidden="true" />
                <span>The next stop</span>
              </p>

              <h2 className="mt-5 font-display text-[clamp(2.9rem,7.6vw,6.6rem)] font-normal leading-[0.92] tracking-[-0.028em] text-ink">
                The road ahead is <span className="accent text-[#a8371f]">open.</span>
              </h2>

              <p className="mt-6 max-w-[39rem] text-[16px] leading-[1.7] text-ink/85 sm:text-[18px]">
                {sunriseParagraph}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-3">
                <a href={`mailto:${site.email}`} className="btn btn-primary">
                  <Mail className="h-3.5 w-3.5" />
                  Email me
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <CopyEmail className="btn-sky" />
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sky"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sky"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-ink">
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="link-quiet inline-flex items-center gap-1.5 text-ink"
                >
                  <Document className="h-3.5 w-3.5" />
                  Résumé (PDF)
                </a>
                <span className="hidden h-3 w-px bg-ink/25 sm:block" aria-hidden="true" />
                <span>{site.location}</span>
                <span className="hidden h-3 w-px bg-ink/25 sm:block" aria-hidden="true" />
                <span>IST · UTC +5:30</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
