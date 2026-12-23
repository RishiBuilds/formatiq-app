"use client";

import { useState } from "react";
import { Accordion } from "radix-ui";
import { ArrowRight, Plus } from "lucide-react";

const faqs = [
  {
    id: "how",
    question: "How does Formatiq keep my formatting?",
    answer:
      "It swaps letters for Unicode lookalikes for bold and italic, adds marks for underline and strikethrough, and writes lists as plain-text markers.",
    demo: ["Bold", "𝗕𝗼𝗹𝗱"],
  },
  {
    id: "sources",
    question: "Where can I paste from?",
    answer:
      "You can paste from ChatGPT, Claude, Gemini or Notion. Markdown such as **bold** is converted too.",
    demo: ["**Hi**", "𝗛𝗶"],
  },
  {
    id: "unchanged",
    question: "What stays unchanged?",
    answer:
      "Links, email addresses, mentions, hashtags, emoji and non-Latin scripts such as Hindi are not restyled.",
    demo: ["#Build", "#Build"],
  },
  {
    id: "plain",
    question: "Can I copy without styling?",
    answer: "Yes. Use the plain-text copy button.",
    demo: ["𝗛𝗶", "Hi"],
  },
  {
    id: "privacy",
    question: "Is my content stored or shared?",
    answer:
      "Conversion happens in your browser. Your draft can be saved on this device, and Clear removes it. Your text isn’t sent to a server.",
    demo: ["Draft", "Local"],
  },
  {
    id: "account",
    question: "Do I need an account?",
    answer: "No. Paste your text and copy the result.",
    demo: ["Sign up", "Paste"],
  },
  {
    id: "a11y",
    question: "Does styled text affect accessibility or search?",
    answer:
      "Yes. Screen readers may garble it and search may miss it, so style only a few words.",
    demo: ["𝗔𝗮", "Aa?"],
  },
  {
    id: "linkedin",
    question: "Has this been verified on LinkedIn?",
    answer:
      "Not yet. How LinkedIn displays these characters, whether they affect reach and how it counts them are all unverified.",
    demo: ["LinkedIn", "?"],
  },
];

// A system font, so the Unicode glyphs render properly.
const glyphFont = { fontFamily: 'system-ui, "Segoe UI Symbol", sans-serif' };

const FAQSection = () => {
  const [open, setOpen] = useState(faqs[0].id);
  const [before, after] = (faqs.find((f) => f.id === open) ?? faqs[0]).demo;

  return (
    <section id="faq" className="bg-background py-14 lg:py-20">
      <div className="section-container grid gap-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-12">
        <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.05] tracking-tight text-foreground">
            Questions, answered
          </h2>

          <div
            key={open}
            aria-hidden="true"
            style={glyphFont}
            className="flex flex-wrap items-center gap-3 text-2xl font-semibold"
          >
            <span className="rounded-[4px] border-[3px] border-border bg-card px-4 py-3 text-foreground motion-safe:animate-in motion-safe:slide-in-from-left-4 motion-safe:fade-in">
              {before}
            </span>
            <ArrowRight className="size-7 text-foreground" />
            <span className="rounded-[4px] border-[3px] border-border bg-pink px-4 py-3 text-accent-ink shadow-[6px_6px_0_var(--border)] motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:spin-in-6 motion-safe:duration-300">
              {after}
            </span>
          </div>
        </div>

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
              className="group overflow-hidden rounded-[4px] border-[3px] border-border bg-card text-foreground shadow-[4px_4px_0_var(--border)] transition-colors data-[state=open]:bg-yellow data-[state=open]:text-accent-ink"
            >
              <Accordion.Header>
                <Accordion.Trigger className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-lg font-bold focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-current">
                  {faq.question}
                  <Plus
                    aria-hidden="true"
                    className="size-6 shrink-0 motion-safe:transition-transform motion-safe:duration-300 group-data-[state=open]:rotate-45"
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
      </div>
    </section>
  );
};

export default FAQSection;