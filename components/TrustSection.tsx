"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ClipboardPaste,
  Copy,
  Eye,
  type LucideIcon,
} from "lucide-react";

type Step = {
  icon: LucideIcon;
  title: string;
  description: string;
  badgeClass: string;
};

const STEPS: Step[] = [
  {
    icon: ClipboardPaste,
    title: "Paste",
    description:
      "Paste rich text from ChatGPT, Claude, Gemini or Notion, or type Markdown directly in the editor.",
    badgeClass: "bg-yellow text-accent-ink",
  },
  {
    icon: Eye,
    title: "Check",
    description:
      "Review the converted Unicode preview, check the character count, and adjust emphasis or lists with the toolbar or shortcuts.",
    badgeClass: "bg-blue text-blue-ink",
  },
  {
    icon: Copy,
    title: "Copy",
    description:
      "Copy the styled Unicode output or the plain-text version. Conversion runs in your browser and nothing is sent to a server.",
    badgeClass: "bg-green text-accent-ink",
  },
];

export default function TrustSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const start = vh * 0.85;
      const end = vh * 0.25;
      const raw = (start - rect.top) / (start - end + rect.height * 0.35);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    rafId = window.requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const activeIndex = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-b-[3px] border-border bg-background py-14 lg:py-20"
    >
      <div className="section-container">
        <div className="mb-8 max-w-2xl space-y-3">
          <span className="inline-block rounded-[4px] border-[3px] border-border bg-blue px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-blue-ink">
            How it works
          </span>
          <h2
            id="how-it-works-heading"
            className="text-balance font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-[1.1] tracking-tight text-foreground"
          >
            Three steps. No account.
          </h2>
          <p className="text-pretty font-sans text-base leading-relaxed text-muted-foreground">
            Formatiq maps formatted text into Unicode characters deterministically
            in your browser.
          </p>
        </div>

        <div aria-hidden="true" className="mb-5 hidden md:block">
          <div className="relative h-3 w-full overflow-hidden rounded-[4px] border-[3px] border-border bg-secondary">
            <div
              className="h-full origin-left bg-yellow motion-reduce:transition-none"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
          <div className="mt-2 grid grid-cols-3 font-mono text-[11px] font-bold uppercase tracking-wider">
            {STEPS.map((step, i) => (
              <span
                key={step.title}
                className={
                  i <= activeIndex ? "text-foreground" : "text-muted-foreground"
                }
              >
                0{i + 1} {step.title}
              </span>
            ))}
          </div>
        </div>

        <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, description, badgeClass }, index) => {
            const number = String(index + 1).padStart(2, "0");
            const threshold = index * 0.28;
            const localProgress = Math.max(
              0,
              Math.min(1, (progress - threshold) / 0.28),
            );
            const isActive = index === activeIndex;

            return (
              <li
                key={title}
                style={{
                  transform: `translateY(${((1 - localProgress) * 14).toFixed(1)}px)`,
                  opacity: Number((0.68 + localProgress * 0.32).toFixed(2)),
                }}
                className={`brutal-card flex flex-col justify-between bg-card p-5 transition-[border-color,box-shadow] duration-200 motion-reduce:!transform-none motion-reduce:!opacity-100 sm:p-6 ${
                  isActive ? "ring-2 ring-yellow ring-offset-2 ring-offset-background" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-10 w-12 shrink-0 items-center justify-center rounded-[4px] border-[3px] border-border font-mono text-sm font-bold tabular-nums ${badgeClass}`}
                    >
                      {number}
                    </span>
                    <Icon
                      className="size-5 shrink-0 text-foreground"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight text-foreground">
                    {title}
                  </h3>

                  <p className="mt-2.5 text-pretty font-sans text-base leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <p className="mt-6 inline-flex max-w-2xl items-start gap-2 rounded-[4px] border-[3px] border-border bg-secondary px-3.5 py-2.5 font-mono text-xs font-bold leading-relaxed text-foreground">
          <AlertTriangle
            className="mt-0.5 size-4 shrink-0"
            strokeWidth={2.5}
            aria-hidden="true"
          />
          <span>
            Styled Unicode can affect screen readers and search. Use it only
            when you want the visual formatting.
          </span>
        </p>
      </div>
    </section>
  );
}
