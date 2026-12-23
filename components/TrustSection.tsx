import {
  AlertTriangle,
  Binary,
  Eye,
  Shield,
  Zap,
  type LucideIcon,
} from "lucide-react";

type TrustStep = {
  icon: LucideIcon;
  title: string;
  description: string;
  badgeClass: string;
};

const STEPS: TrustStep[] = [
  {
    icon: Zap,
    title: "Instant",
    description: "No signup. Paste, edit, and copy in the browser.",
    badgeClass: "bg-yellow text-accent-ink",
  },
  {
    icon: Binary,
    title: "Deterministic",
    description:
      "The same input always produces the same converted text. No model is used.",
    badgeClass: "bg-blue text-blue-ink",
  },
  {
    icon: Eye,
    title: "Preview first",
    description: "The preview shows the converted text before you copy it.",
    badgeClass: "bg-green text-accent-ink",
  },
  {
    icon: Shield,
    title: "Local drafts",
    description:
      "Content stays in your browser. Drafts are saved in localStorage on this device and can be cleared.",
    badgeClass: "bg-pink text-accent-ink",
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
            Plain code. No black box.
          </h2>
          <p className="text-pretty font-sans text-base leading-relaxed text-muted-foreground">
            Formatiq maps formatted text into Unicode characters that look like
            bold, italic, underlined, or struck-through text. Whether LinkedIn
            displays those characters as intended has not been verified in this
            project.
          </p>
        </div>

        <ol className="brutal-card divide-y-[3px] divide-border overflow-hidden bg-card">
          {STEPS.map(({ icon: Icon, title, description, badgeClass }, index) => {
            const number = String(index + 1).padStart(2, "0");

            return (
              <li
                key={title}
                className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-[auto_12rem_minmax(0,1fr)] sm:items-center sm:gap-6 sm:p-6"
              >
                <div className="flex items-center gap-3">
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

                <h3 className="font-display text-xl font-extrabold leading-tight text-foreground">
                  {title}
                </h3>

                <p className="text-pretty font-sans text-base leading-relaxed text-muted-foreground">
                  {description}
                </p>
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