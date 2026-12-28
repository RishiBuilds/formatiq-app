"use client";

import { useMemo, useState } from "react";
import { ArrowDown } from "lucide-react";
import { convertPaste } from "@/lib/convert";
import PasteCTABtn, { scrollToTool } from "./PasteCTABtn";

const DEFAULT_MINI_INPUT = `**Ship small, learn fast.**
- Start with *one* clear problem
- Share progress with #BuildInPublic
- Keep links readable: https://example.com`;

const HeroSection = () => {
  const [miniInput, setMiniInput] = useState(DEFAULT_MINI_INPUT);
  const miniOutput = useMemo(
    () => convertPaste({ text: miniInput }),
    [miniInput],
  );

  return (
    <section
      aria-labelledby="hero-heading"
      className="flex min-h-[calc(100svh-4rem)] flex-col justify-start border-b-[3px] border-border bg-background pb-8 pt-6 lg:pb-10 lg:pt-8"
    >
      <div className="section-container">
        <div className="mx-auto max-w-4xl text-center motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300">
          <span className="mb-3 inline-flex items-center rounded-[4px] border-2 border-border bg-green px-3 py-1 font-mono text-xs font-bold text-accent-ink shadow-[3px_3px_0_var(--shadow-color)]">
            Free · Private · No sign-up
          </span>

          <h1
            id="hero-heading"
            className="text-balance font-display text-[clamp(2rem,4.4vw,3.5rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-foreground"
          >
            Make your LinkedIn post stand out
          </h1>

          <p className="mx-auto mt-3 max-w-[54ch] text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            Paste from ChatGPT, Claude, Gemini or Notion. Formatiq turns your
            formatting and lists into Unicode text you can copy, right in your
            browser.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <PasteCTABtn size="default" />
            <a
              href="#how-it-works"
              className="brutal-press-sm inline-flex h-10 items-center rounded-[4px] border-[3px] border-border bg-card px-4 text-sm font-bold text-foreground shadow-[4px_4px_0_var(--shadow-color)] hover:bg-secondary"
            >
              How it works
            </a>
          </div>
        </div>

        <div className="brutal-card mt-6 overflow-hidden bg-card">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-border bg-secondary px-4 py-2 text-foreground">
            <span className="font-mono text-xs font-bold">
              Live mini converter
            </span>
            <button
              type="button"
              onClick={scrollToTool}
              className="inline-flex items-center gap-1 rounded-[4px] border-2 border-border bg-card px-2.5 py-1 text-xs font-bold text-foreground transition-colors hover:bg-background focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Open full editor
              <ArrowDown aria-hidden="true" className="size-3.5" strokeWidth={2} />
            </button>
          </div>

          <div className="grid min-w-0 grid-cols-1 divide-y-[3px] divide-border md:grid-cols-2 md:divide-x-[3px] md:divide-y-0">
            <div className="flex min-w-0 flex-col bg-card p-3 sm:p-4">
              <label
                htmlFor="hero-mini-input"
                className="mb-1.5 font-mono text-xs font-bold text-muted-foreground"
              >
                Markdown input
              </label>
              <textarea
                id="hero-mini-input"
                value={miniInput}
                onChange={(event) => setMiniInput(event.target.value)}
                rows={5}
                spellCheck={false}
                placeholder="Type **bold**, *italic*, or - list items..."
                className="min-h-32 w-full flex-1 resize-y rounded-[4px] border-[3px] border-border bg-background p-3 font-mono text-sm leading-relaxed text-foreground placeholder:text-muted-foreground focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
              />
            </div>

            <div className="flex min-w-0 flex-col bg-secondary p-3 sm:p-4">
              <span
                id="hero-mini-output-label"
                className="mb-1.5 font-mono text-xs font-bold text-muted-foreground"
              >
                Converted output
              </span>
              <pre
                tabIndex={0}
                aria-labelledby="hero-mini-output-label"
                aria-live="polite"
                className="min-h-32 w-full flex-1 overflow-auto whitespace-pre-wrap break-words rounded-[4px] border-[3px] border-border bg-card p-3 font-unicode text-sm leading-relaxed text-foreground motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300 motion-safe:delay-150 motion-safe:fill-mode-both focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {miniOutput || "Converted text appears here as you type."}
              </pre>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t-[3px] border-border bg-background px-4 py-2 text-xs font-semibold text-muted-foreground">
            <span>Runs the real browser converter. Does not affect your saved draft below.</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
