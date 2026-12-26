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
};

const STEPS: Step[] = [
  {
    icon: ClipboardPaste,
    title: "Paste",
    description:
      "Paste rich text from ChatGPT, Claude, Gemini or Notion, or type Markdown directly in the editor.",
  },
  {
    icon: Eye,
    title: "Check",
    description:
      "Review the converted Unicode preview, check the character count, and adjust emphasis or lists with the toolbar or shortcuts.",
  },
  {
    icon: Copy,
    title: "Copy",
    description:
      "Copy the styled Unicode output or the plain-text version. Conversion runs in your browser and nothing is sent to a server.",
  },
];

export default function TrustSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(1);
  const [revealed, setRevealed] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      return;
    }

    const sectionEl = sectionRef.current;
    let observer: IntersectionObserver | undefined;
    if (sectionEl) {
      const rect = sectionEl.getBoundingClientRect();
      if (rect.top > window.innerHeight) {
        setRevealed(false);
        observer = new IntersectionObserver(
          (entries) => {
            if (entries[0]?.isIntersecting) {
              setRevealed(true);
              observer?.disconnect();
            }
          },
          { threshold: 0.12 },
        );
        observer.observe(sectionEl);
      }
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
      observer?.disconnect();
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
          <span className="inline-block rounded-[4px] border-[3px] border-border bg-secondary px-2.5 py-0.5 font-mono text-xs font-bold text-foreground">
            How it works
          </span>
          <h2
            id="how-it-works-heading"
            className="text-balance font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.1] tracking-tight text-foreground"
          >
            Three steps. No account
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
          <div className="mt-2 grid grid-cols-3 font-mono text-xs font-semibold tabular-nums">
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
          {STEPS.map(({ icon: Icon, title, description }, index) => {
            const number = String(index + 1).padStart(2, "0");
            const isActive = index === activeIndex;

            return (
              <li
                key={title}
                style={{ transitionDelay: revealed ? `${index * 50}ms` : "0ms" }}
                className={`brutal-card flex flex-col justify-between bg-card p-5 transition-[opacity,transform,border-color,box-shadow] duration-250 ease-[var(--ease-out-strong)] motion-reduce:!opacity-100 motion-reduce:!transform-none sm:p-6 ${
                  revealed ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                } ${
                  isActive ? "border-border ring-2 ring-yellow ring-offset-2 ring-offset-background" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-10 w-12 shrink-0 items-center justify-center rounded-[4px] border-[3px] border-border font-mono text-sm font-bold tabular-nums transition-colors duration-200 ${
                        isActive
                          ? "bg-yellow text-accent-ink"
                          : "bg-secondary text-foreground"
                      }`}
                    >
                      {number}
                    </span>
                    <Icon
                      className="size-5 shrink-0 text-muted-foreground"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-foreground">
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

        <p className="mt-6 inline-flex max-w-2xl items-start gap-2 rounded-[4px] border-[3px] border-border bg-secondary px-3.5 py-2.5 font-mono text-xs font-semibold leading-relaxed text-foreground">
          <AlertTriangle
            className="mt-0.5 size-4 shrink-0"
            strokeWidth={2}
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
