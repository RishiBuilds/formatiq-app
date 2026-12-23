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
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-b-[3px] border-border bg-background py-14 lg:py-20"
    >
      <div className="section-container">
        <div className="mb-10 max-w-2xl space-y-3">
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

        <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, description, badgeClass }, index) => {
            const number = String(index + 1).padStart(2, "0");

            return (
              <li
                key={title}
                className="brutal-card flex flex-col justify-between bg-card p-5 sm:p-6"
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
