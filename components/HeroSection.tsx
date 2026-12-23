import { ArrowDown } from "lucide-react";
import { SOLUTION_SAMPLE_OUTPUT } from "@/lib/solution-sample";
import PasteCTABtn from "./PasteCTABtn";

const BEFORE_TEXT = SOLUTION_SAMPLE_OUTPUT.replace(/[\u0332\u0336]/g, "").normalize("NFKC");

const previews = [
  { title: "Plain text", text: BEFORE_TEXT, color: "bg-pink", tilt: "lg:-rotate-1" },
  { title: "With Formatiq", text: SOLUTION_SAMPLE_OUTPUT, color: "bg-green", tilt: "lg:rotate-1" },
];

const HeroSection = () => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b-[3px] border-border bg-background py-10 lg:py-14"
    >
      <div className="section-container grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="min-w-0 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-500">
          <h1
            id="hero-heading"
            className="text-balance font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-foreground"
          >
            Format your post for LinkedIn.
          </h1>

          <p className="mt-5 max-w-[46ch] text-pretty text-lg leading-relaxed text-muted-foreground">
            Paste from ChatGPT, Claude, Gemini or Notion. Formatiq turns your
            formatting and lists into Unicode text you can copy, right in your
            browser.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <PasteCTABtn size="lg" />
            <a
              href="#how-it-works"
              className="brutal-press-sm inline-flex h-11 items-center rounded-[4px] border-[3px] border-border bg-card px-5 text-sm font-bold text-foreground shadow-[4px_4px_0_var(--shadow-color)] hover:bg-secondary"
            >
              How it works
            </a>
          </div>
        </div>

        <div className="flex min-w-0 flex-col items-stretch gap-3">
          {previews.map(({ title, text, color, tilt }, index) => (
            <div key={title} className="contents">
              {index > 0 && (
                <ArrowDown
                  aria-hidden="true"
                  strokeWidth={3}
                  className="mx-auto size-7 text-foreground motion-safe:animate-bounce motion-safe:[animation-iteration-count:3]"
                />
              )}
              <figure className={`brutal-card-sm overflow-hidden ${tilt}`}>
                <figcaption
                  className={`border-b-[3px] border-border px-4 py-2 font-display text-sm font-bold text-accent-ink ${color}`}
                >
                  {title}
                </figcaption>
                <pre
                  tabIndex={0}
                  aria-label={`${title} example`}
                  className="max-h-44 overflow-y-auto whitespace-pre-wrap break-words bg-card px-4 py-3 font-unicode text-[0.9rem] leading-relaxed text-foreground focus-visible:outline-3 focus-visible:-outline-offset-4"
                >
                  {text}
                </pre>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;