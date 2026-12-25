"use client";

import { useMemo, useState } from "react";
import { ArrowDown } from "lucide-react";
import { convertPaste } from "@/lib/convert";
import { Hero3DBackdrop } from "./Hero3DBackdrop";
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
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-x-clip border-b-[3px] border-border bg-background py-5 lg:py-7"
    >
      <Hero3DBackdrop />
      <div className="section-container relative z-10">
        <div className="mx-auto max-w-4xl text-center motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-500">
          <h1
            id="hero-heading"
            className="text-balance font-display text-[clamp(2rem,4.4vw,3.5rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-foreground"
          >
            Format your post for LinkedIn.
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

        <div className="brutal-card mt-5 overflow-hidden bg-card lg:mt-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-border bg-yellow px-4 py-2 text-accent-ink">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="flex gap-1.5">
                <span className="size-3 rounded-[2px] border-2 border-black bg-[#ff5ca8]" />
                <span className="size-3 rounded-[2px] border-2 border-black bg-[#35d07f]" />
                <span className="size-3 rounded-[2px] border-2 border-black bg-[#2f5bff]" />
              </span>
              <span className="font-mono text-xs font-bold uppercase tracking-wider">
                Live mini converter
              </span>
            </div>
            <button
              type="button"
              onClick={scrollToTool}
              className="inline-flex items-center gap-1 rounded-[4px] border-2 border-black bg-[#fffdf5] px-2.5 py-1 text-xs font-bold text-black transition-colors hover:bg-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Open full editor
              <ArrowDown aria-hidden="true" className="size-3.5" strokeWidth={3} />
            </button>
          </div>

          <div className="grid min-w-0 grid-cols-1 divide-y-[3px] divide-border md:grid-cols-2 md:divide-x-[3px] md:divide-y-0">
            <div className="flex min-w-0 flex-col bg-card p-3 sm:p-4">
              <label
                htmlFor="hero-mini-input"
                className="mb-1.5 font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground"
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
                className="min-h-[8rem] w-full flex-1 resize-y rounded-[4px] border-[3px] border-border bg-background p-2.5 font-mono text-[13px] leading-relaxed text-foreground placeholder:text-muted-foreground focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
              />
            </div>

            <div className="flex min-w-0 flex-col bg-secondary p-3 sm:p-4">
              <span
                id="hero-mini-output-label"
                className="mb-1.5 font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground"
              >
                Converted output
              </span>
              <pre
                tabIndex={0}
                aria-labelledby="hero-mini-output-label"
                aria-live="polite"
                className="min-h-[8rem] w-full flex-1 overflow-auto whitespace-pre-wrap break-words rounded-[4px] border-[3px] border-border bg-card p-2.5 font-unicode text-[13px] leading-relaxed text-foreground focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {miniOutput || "Converted text appears here as you type."}
              </pre>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t-[3px] border-border bg-background px-4 py-1.5 text-xs font-semibold text-muted-foreground">
            <span>Runs the real browser converter. Does not affect your saved draft below.</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
