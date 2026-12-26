const SOURCES = ["ChatGPT", "Claude", "Gemini", "Notion"];

export default function SourcesMarquee() {
  return (
    <section
      aria-labelledby="sources-heading"
      className="border-b-[3px] border-border bg-secondary py-5"
    >
      <div className="section-container mb-3">
        <p
          id="sources-heading"
          className="font-mono text-xs font-bold text-muted-foreground"
        >
          Paste rich text or Markdown from
        </p>
      </div>

      <div className="border-y-[3px] border-border bg-card py-4">
        <ul className="section-container flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-12">
          {SOURCES.map((source) => (
            <li
              key={source}
              className="flex items-center gap-3 whitespace-nowrap font-display text-xl font-extrabold tracking-tight text-foreground sm:text-2xl"
            >
              <span
                aria-hidden="true"
                className="size-2.5 shrink-0 border-2 border-border bg-yellow"
              />
              <span>{source}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
