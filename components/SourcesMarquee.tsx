"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

const SOURCES = ["ChatGPT", "Claude", "Gemini", "Notion"];

export default function SourcesMarquee() {
  const [paused, setPaused] = useState(false);

  const renderGroup = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12 ${
        hidden ? "marquee-duplicate" : ""
      }`}
    >
      {SOURCES.map((source) => (
        <li
          key={`${hidden ? "dup" : "main"}-${source}`}
          className="flex items-center gap-8 whitespace-nowrap font-display text-xl font-extrabold tracking-tight text-foreground sm:gap-12 sm:text-2xl"
        >
          <span>{source}</span>
          <span
            aria-hidden="true"
            className="size-2.5 shrink-0 border-2 border-border bg-yellow"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-labelledby="sources-heading"
      className="border-b-[3px] border-border bg-secondary py-5"
    >
      <div className="section-container mb-3 flex flex-wrap items-center justify-between gap-2">
        <p
          id="sources-heading"
          className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground"
        >
          Paste plain text or Markdown from (not affiliated with)
        </p>
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused((prev) => !prev)}
          className="brutal-press-sm inline-flex min-h-9 items-center gap-1.5 rounded-[4px] border-[3px] border-border bg-card px-3 text-xs font-bold text-foreground shadow-[3px_3px_0_var(--shadow-color)] hover:bg-yellow hover:text-accent-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {paused ? (
            <>
              <Play aria-hidden="true" className="size-3.5" strokeWidth={2.5} />
              Play
            </>
          ) : (
            <>
              <Pause aria-hidden="true" className="size-3.5" strokeWidth={2.5} />
              Pause
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-clip border-y-[3px] border-border bg-card py-4">
        <div
          className="marquee-track"
          data-paused={paused ? "true" : "false"}
        >
          {renderGroup(false)}
          {renderGroup(true)}
        </div>
      </div>
    </section>
  );
}
