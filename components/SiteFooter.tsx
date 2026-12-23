const GITHUB_URL = "https://github.com/RishiBuilds/formatiq-app";
const X_URL = "https://x.com/rishitwts_";

const sectionLinks = [
  { label: "Tool", href: "#tool-section" },
  { label: "How it works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

const externalLinks = [
  { label: "GitHub", href: GITHUB_URL },
  { label: "X", href: X_URL },
];

const linkClass =
  "brutal-press-sm inline-flex min-h-10 items-center gap-1.5 rounded-[4px] border-[3px] border-black bg-[#fffdf5] px-3.5 text-sm font-bold text-black shadow-[3px_3px_0_#000] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-black";

export function SiteFooter() {
  return (
    <footer className="border-t-[3px] border-border bg-yellow text-accent-ink">
      <div className="section-container py-6 lg:py-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p className="font-display text-2xl font-extrabold leading-none tracking-tight">
              Formatiq
            </p>
            <p className="max-w-[38ch] text-pretty text-sm font-semibold leading-snug">
              Format your LinkedIn post right in your browser. No account needed.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-2.5">
            {sectionLinks.map(({ label, href }) => (
              <a key={href} href={href} className={linkClass}>
                {label}
              </a>
            ))}
            {externalLinks.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {label}
                <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t-[3px] border-black pt-4">
          <p className="text-sm font-bold">Built by ✦ RISHI</p>
          <a href="#" className="text-sm font-bold underline underline-offset-4">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
