"use client";

const GITHUB_URL = "https://github.com/RishiBuilds/formatiq-app";
const GITHUB_ISSUES_URL = "https://github.com/RishiBuilds/formatiq-app/issues";
const X_URL = "https://x.com/rishitwts_";

const pageLinks = [
  { label: "Editor", href: "#tool-section" },
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

const projectLinks = [
  { label: "GitHub", href: GITHUB_URL },
  { label: "Issues", href: GITHUB_ISSUES_URL },
  { label: "X", href: X_URL },
];

const linkClass =
  "inline-flex min-h-9 items-center gap-1 rounded-[4px] border-2 border-transparent px-1 text-sm font-bold text-foreground underline decoration-2 underline-offset-4 transition-colors hover:border-border hover:bg-yellow hover:text-accent-ink hover:no-underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function SiteFooter() {
  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="border-t-[3px] border-border bg-card text-foreground">
      <div className="section-container py-10 lg:py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)_minmax(0,0.8fr)]">
          <div className="space-y-2.5">
            <p className="inline-flex items-center gap-2 rounded-[4px] border-[3px] border-border bg-yellow px-3 py-1 font-display text-xl font-extrabold leading-none text-accent-ink shadow-[3px_3px_0_var(--shadow-color)]">
              <span aria-hidden="true" className="size-2.5 border-2 border-accent-ink bg-blue" />
              Formatiq
            </p>
            <p className="max-w-[38ch] text-pretty text-sm leading-relaxed text-muted-foreground">
              Convert bold, italics, underline, strikethrough and lists into
              Unicode text in your browser. No account needed.
            </p>
          </div>

          <nav aria-label="Footer page links" className="space-y-2.5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
              On this page
            </h2>
            <ul className="flex flex-col items-start gap-1.5">
              {pageLinks.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className={linkClass}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer project links" className="space-y-2.5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Project
            </h2>
            <ul className="flex flex-col items-start gap-1.5">
              {projectLinks.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {label}
                    <span aria-hidden="true">↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 border-t-[3px] border-border pt-6">
          <p
            aria-hidden="true"
            className="chrome-wordmark select-none text-center font-display text-[clamp(3.25rem,17vw,12rem)] font-extrabold leading-[0.88] tracking-[-0.045em]"
          >
            Formatiq
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t-[3px] border-border pt-5">
          <p className="text-sm font-bold text-foreground">Built by ✦ RISHI</p>
          <button type="button" onClick={scrollToTop} className={linkClass}>
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
