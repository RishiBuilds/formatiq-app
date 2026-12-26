"use client";

import { useState } from "react";
import { Accordion } from "radix-ui";
import { ArrowUpRight, MessageSquareWarning, Plus } from "lucide-react";

const GITHUB_ISSUES_URL = "https://github.com/RishiBuilds/formatiq-app/issues";

const faqs = [
  {
    id: "how",
    question: "How does Formatiq keep my formatting?",
    answer:
      "It swaps letters for Unicode lookalikes for bold and italic, adds marks for underline and strikethrough, and writes lists as plain-text markers.",
  },
  {
    id: "sources",
    question: "Where can I paste from?",
    answer:
      "You can paste from ChatGPT, Claude, Gemini or Notion. Markdown such as **bold** is converted too.",
  },
  {
    id: "unchanged",
    question: "What stays unchanged?",
    answer:
      "Links, email addresses, mentions, hashtags, emoji and non-Latin scripts such as Hindi are not restyled.",
  },
  {
    id: "plain",
    question: "Can I copy without styling?",
    answer: "Yes. Use the plain-text copy button.",
  },
  {
    id: "privacy",
    question: "Is my content stored or shared?",
    answer:
      "Conversion happens in your browser. Your draft can be saved on this device, and Clear removes it. Your text isn’t sent to a server.",
  },
  {
    id: "account",
    question: "Do I need an account?",
    answer: "No. Paste your text and copy the result.",
  },
  {
    id: "a11y",
    question: "Does styled text affect accessibility or search?",
    answer:
      "Yes. Screen readers may garble it and search may miss it, so style only a few words.",
  },
];

const FAQSection = () => {
  const [open, setOpen] = useState(faqs[0].id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b-[3px] border-border bg-background py-14 lg:py-20"
    >
      <div className="section-container">
        <div className="mb-8 max-w-2xl space-y-2">
          <span className="inline-block rounded-[4px] border-[3px] border-border bg-secondary px-2.5 py-0.5 font-mono text-xs font-bold text-foreground">
            FAQ
          </span>
          <h2
            id="faq-heading"
            className="font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.05] tracking-tight text-foreground"
          >
            Questions, answered
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-10">
          <Accordion.Root
            type="single"
            collapsible
            value={open}
            onValueChange={setOpen}
            className="space-y-4"
          >
            {faqs.map((faq) => (
              <Accordion.Item
                key={faq.id}
                value={faq.id}
                className="group overflow-hidden rounded-[4px] border-[3px] border-border bg-card text-foreground shadow-[4px_4px_0_var(--shadow-color)] transition-colors data-[state=open]:bg-yellow data-[state=open]:text-accent-ink"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-lg font-bold focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-current">
                    {faq.question}
                    <Plus
                      aria-hidden="true"
                      className="size-6 shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-[var(--ease-out-strong)] group-data-[state=open]:rotate-45"
                    />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden motion-safe:data-[state=closed]:animate-accordion-up motion-safe:data-[state=open]:animate-accordion-down">
                  <p className="max-w-[60ch] px-5 pb-5 text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>

          <aside className="brutal-card bg-card p-6 lg:sticky lg:top-24">
            <span className="inline-flex size-10 items-center justify-center rounded-[4px] border-[3px] border-border bg-secondary text-foreground">
              <MessageSquareWarning
                aria-hidden="true"
                className="size-5"
                strokeWidth={2}
              />
            </span>
            <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight text-foreground">
              Found a bug or formatting quirk?
            </h3>
            <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
              Share the pasted input, what Formatiq produced, and what you
              expected by opening an issue on GitHub.
            </p>
            <a
              href={GITHUB_ISSUES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-press-sm mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[4px] border-[3px] border-border bg-yellow px-4 text-sm font-bold text-accent-ink shadow-[4px_4px_0_var(--shadow-color)] hover:bg-[#ffe14d] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Open GitHub issues
              <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={2.5} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
