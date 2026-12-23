"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { SOLUTION_SAMPLE_OUTPUT } from "@/lib/solution-sample";

type Status = "idle" | "copied" | "failed";

const messages: Record<Status, string> = {
  idle: "",
  copied: "Copied. Paste it into LinkedIn’s post box to check it.",
  failed: "Couldn’t copy. Select the sample text and copy it yourself.",
};

const SolutionSection = () => {
  const [status, setStatus] = useState<Status>("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SOLUTION_SAMPLE_OUTPUT);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  const Icon = status === "copied" ? Check : Copy;

  return (
    <section
      aria-labelledby="solution-heading"
      className="border-b-[3px] border-border bg-secondary py-14 lg:py-20"
    >
      <div className="section-container grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <h2
            id="solution-heading"
            className="text-balance font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.05] tracking-tight text-foreground"
          >
            Try a converted post
          </h2>
          <p className="mt-4 max-w-[42ch] text-pretty text-lg leading-relaxed text-muted-foreground">
            This sample was made by Formatiq. LinkedIn’s display of it hasn’t
            been verified yet.
          </p>

          <button
            type="button"
            onClick={copy}
            className="brutal-press-sm mt-6 inline-flex min-h-11 items-center gap-2 rounded-[4px] border-[3px] border-border bg-yellow px-5 text-sm font-bold text-accent-ink shadow-[4px_4px_0_var(--shadow-color)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-current"
          >
            <Icon aria-hidden="true" className="size-4" strokeWidth={3} />
            {status === "copied" ? "Copied" : "Copy this sample"}
          </button>
          <p role="status" className="mt-3 min-h-6 text-sm font-semibold text-foreground">
            {messages[status]}
          </p>
        </div>

        <div className="brutal-card overflow-hidden bg-background lg:rotate-1">
          <div aria-hidden="true" className="flex gap-2 border-b-[3px] border-border bg-green px-4 py-3">
            {["bg-pink", "bg-yellow", "bg-blue"].map((color) => (
              <span key={color} className={`size-3.5 border-2 border-black ${color}`} />
            ))}
          </div>
          <pre className="whitespace-pre-wrap break-words p-6 font-unicode text-base leading-relaxed text-foreground lg:p-8 lg:text-lg">
            {SOLUTION_SAMPLE_OUTPUT}
          </pre>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;