"use client";

import { useState } from "react";
import { Tabs } from "radix-ui";
import { ArrowUp, Check, Copy, Eye, FileText } from "lucide-react";
import { SOLUTION_SAMPLE_OUTPUT } from "@/lib/solution-sample";
import { scrollToTool } from "./PasteCTABtn";

type CopyStatus = "idle" | "styled" | "plain" | "failed";

const PLAIN_SAMPLE_OUTPUT = SOLUTION_SAMPLE_OUTPUT.replace(
  /[\u0332\u0336]/g,
  "",
).normalize("NFKC");

export default function ProductTabsSection() {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");

  const copyText = async (text: string, kind: "styled" | "plain") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus(kind);
    } catch {
      setCopyStatus("failed");
    }
  };

  const statusMessage =
    copyStatus === "styled"
      ? "Styled Unicode sample copied. Paste it into LinkedIn’s post box to check how it renders."
      : copyStatus === "plain"
        ? "Plain-text sample copied without Unicode styling."
        : copyStatus === "failed"
          ? "Couldn’t copy automatically. Select the text and copy it yourself."
          : "";

  return (
    <section
      id="product-tour"
      aria-labelledby="product-tabs-heading"
      className="border-b-[3px] border-border bg-secondary py-14 lg:py-20"
    >
      <div className="section-container">
        <div className="mb-8 max-w-2xl space-y-3">
          <span className="inline-block rounded-[4px] border-[3px] border-border bg-card px-2.5 py-0.5 font-mono text-xs font-bold text-foreground">
            Inside Formatiq
          </span>
          <h2
            id="product-tabs-heading"
            className="text-balance font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.05] tracking-tight text-foreground"
          >
            Editor, preview, and copy in one flow
          </h2>
        </div>

        <Tabs.Root defaultValue="editor" className="brutal-card overflow-hidden bg-card">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-border bg-background px-4 py-3">
            <Tabs.List
              aria-label="Product workflow views"
              className="flex flex-wrap gap-2"
            >
              <Tabs.Trigger
                value="editor"
                className="brutal-press-sm inline-flex min-h-10 items-center gap-2 rounded-[4px] border-[3px] border-border bg-card px-4 text-sm font-bold text-foreground shadow-[3px_3px_0_var(--shadow-color)] data-[state=active]:bg-yellow data-[state=active]:text-accent-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <FileText aria-hidden="true" className="size-4" strokeWidth={2.5} />
                Editor
              </Tabs.Trigger>
              <Tabs.Trigger
                value="preview"
                className="brutal-press-sm inline-flex min-h-10 items-center gap-2 rounded-[4px] border-[3px] border-border bg-card px-4 text-sm font-bold text-foreground shadow-[3px_3px_0_var(--shadow-color)] data-[state=active]:bg-yellow data-[state=active]:text-accent-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Eye aria-hidden="true" className="size-4" strokeWidth={2.5} />
                Preview
              </Tabs.Trigger>
              <Tabs.Trigger
                value="copy"
                className="brutal-press-sm inline-flex min-h-10 items-center gap-2 rounded-[4px] border-[3px] border-border bg-card px-4 text-sm font-bold text-foreground shadow-[3px_3px_0_var(--shadow-color)] data-[state=active]:bg-yellow data-[state=active]:text-accent-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Copy aria-hidden="true" className="size-4" strokeWidth={2.5} />
                Copy
              </Tabs.Trigger>
            </Tabs.List>

            <button
              type="button"
              onClick={scrollToTool}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-[4px] border-[3px] border-border bg-card px-3 text-xs font-bold text-foreground hover:bg-secondary focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Jump to editor
              <ArrowUp aria-hidden="true" className="size-3.5" strokeWidth={2.5} />
            </button>
          </div>

          <Tabs.Content
            value="editor"
            className="p-5 motion-safe:data-[state=active]:animate-in motion-safe:data-[state=active]:fade-in motion-safe:data-[state=active]:slide-in-from-bottom-1 motion-safe:data-[state=active]:duration-150 focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-ring sm:p-7"
          >
            <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
              <div className="space-y-3">
                <h3 className="font-display text-2xl font-extrabold text-foreground">
                  Paste rich text or Markdown
                </h3>
                <p className="text-pretty text-base leading-relaxed text-muted-foreground">
                  The full editor accepts formatted pastes from ChatGPT, Claude,
                  Gemini and Notion, or plain text with Markdown markers. Use
                  toolbar buttons or shortcuts for bold, italic, underline,
                  strikethrough, lists, undo and redo.
                </p>
              </div>
              <div className="rounded-[4px] border-[3px] border-border bg-background p-4 sm:p-5">
                <p className="mb-3 font-mono text-xs font-bold text-muted-foreground">
                  Sample input structure
                </p>
                <div className="space-y-3 text-sm leading-relaxed text-foreground sm:text-base">
                  <p>
                    <strong>I shipped my side project.</strong> Here’s what I learned:
                  </p>
                  <ol className="list-decimal space-y-1 ps-5">
                    <li>
                      <strong>Start small.</strong> One useful feature is enough.
                    </li>
                    <li>
                      <em>Test with real input</em>, not only sample data.
                    </li>
                    <li>
                      Aim for <s>perfect</s> <u>finished</u>.
                    </li>
                  </ol>
                  <p>
                    <strong>
                      <em>What are you building?</em>
                    </strong>
                  </p>
                  <p>#BuildInPublic</p>
                </div>
              </div>
            </div>
          </Tabs.Content>

          <Tabs.Content
            value="preview"
            className="p-5 motion-safe:data-[state=active]:animate-in motion-safe:data-[state=active]:fade-in motion-safe:data-[state=active]:slide-in-from-bottom-1 motion-safe:data-[state=active]:duration-150 focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-ring sm:p-7"
          >
            <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
              <div className="space-y-3">
                <h3 className="font-display text-2xl font-extrabold text-foreground">
                  Inspect the exact Unicode output
                </h3>
                <p className="text-pretty text-base leading-relaxed text-muted-foreground">
                  Every edit updates the converted output right away so you can
                  check emphasis, list markers, and protected hashtags before
                  copying.
                </p>
              </div>
              <pre
                tabIndex={0}
                aria-label="Converted sample output"
                className="overflow-x-auto whitespace-pre-wrap break-words rounded-[4px] border-[3px] border-border bg-background p-4 font-unicode text-sm leading-relaxed text-foreground focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring sm:p-5 sm:text-base"
              >
                {SOLUTION_SAMPLE_OUTPUT}
              </pre>
            </div>
          </Tabs.Content>

          <Tabs.Content
            value="copy"
            className="p-5 motion-safe:data-[state=active]:animate-in motion-safe:data-[state=active]:fade-in motion-safe:data-[state=active]:slide-in-from-bottom-1 motion-safe:data-[state=active]:duration-150 focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-ring sm:p-7"
          >
            <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
              <div className="space-y-4">
                <h3 className="font-display text-2xl font-extrabold text-foreground">
                  Choose styled or plain text
                </h3>
                <p className="text-pretty text-base leading-relaxed text-muted-foreground">
                  Copy the converted Unicode version for visual formatting, or
                  copy plain text without restyled letters when accessibility
                  and search matter most.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => copyText(SOLUTION_SAMPLE_OUTPUT, "styled")}
                    className="brutal-press-sm inline-flex min-h-11 items-center gap-2 rounded-[4px] border-[3px] border-border bg-yellow px-4 text-sm font-bold text-accent-ink shadow-[4px_4px_0_var(--shadow-color)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {copyStatus === "styled" ? (
                      <Check aria-hidden="true" className="size-4" strokeWidth={3} />
                    ) : (
                      <Copy aria-hidden="true" className="size-4" strokeWidth={2.5} />
                    )}
                    Copy styled sample
                  </button>
                  <button
                    type="button"
                    onClick={() => copyText(PLAIN_SAMPLE_OUTPUT, "plain")}
                    className="brutal-press-sm inline-flex min-h-11 items-center gap-2 rounded-[4px] border-[3px] border-border bg-card px-4 text-sm font-bold text-foreground shadow-[4px_4px_0_var(--shadow-color)] hover:bg-secondary focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {copyStatus === "plain" ? (
                      <Check aria-hidden="true" className="size-4" strokeWidth={3} />
                    ) : (
                      <Copy aria-hidden="true" className="size-4" strokeWidth={2.5} />
                    )}
                    Copy plain text
                  </button>
                </div>
                <p role="status" className="min-h-6 text-sm font-semibold text-foreground">
                  {statusMessage}
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[4px] border-[3px] border-border bg-background p-4">
                  <p className="mb-2 font-mono text-xs font-bold text-muted-foreground">
                    Styled Unicode
                  </p>
                  <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-words font-unicode text-xs leading-relaxed text-foreground sm:text-sm">
                    {SOLUTION_SAMPLE_OUTPUT}
                  </pre>
                </div>
                <div className="rounded-[4px] border-[3px] border-border bg-background p-4">
                  <p className="mb-2 font-mono text-xs font-bold text-muted-foreground">
                    Plain text
                  </p>
                  <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-foreground sm:text-sm">
                    {PLAIN_SAMPLE_OUTPUT}
                  </pre>
                </div>
              </div>
            </div>
          </Tabs.Content>
        </Tabs.Root>
      </div>
    </section>
  );
}
