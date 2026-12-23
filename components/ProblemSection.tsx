import { ArrowRight } from "lucide-react";

const sample = (
  <>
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
  </>
);

const stripped =
  "text-muted-foreground [&_*]:font-normal [&_*]:not-italic [&_*]:no-underline [&_ol]:list-none [&_ol]:ps-0";

const cards = [
  { title: "What you write", color: "bg-green", body: "text-foreground", tilt: "lg:-rotate-1" },
  { title: "What a plain paste can look like", color: "bg-pink", body: stripped, tilt: "lg:rotate-1" },
];

const ProblemSection = () => {
  return (
    <section
      aria-labelledby="problem-heading"
      className="border-b-[3px] border-border bg-background py-14 lg:py-20"
    >
      <div className="section-container">
        <h2
          id="problem-heading"
          className="max-w-[18ch] text-balance font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.05] tracking-tight text-foreground"
        >
          Your formatting can get lost on the way
        </h2>
        <p className="mb-10 mt-4 max-w-[52ch] text-pretty text-lg leading-relaxed text-muted-foreground">
          Paste a draft as plain text and bold, italics and list structure can
          disappear.
        </p>

        <div className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          {cards.map(({ title, color, body, tilt }, index) => (
            <div key={title} className="contents">
              {index > 0 && (
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={3}
                  className="size-9 rotate-90 self-center justify-self-center text-foreground lg:rotate-0"
                />
              )}
              <div className={`brutal-card overflow-hidden ${tilt}`}>
                <h3
                  className={`border-b-[3px] border-border px-5 py-3 font-display text-lg font-bold text-accent-ink ${color}`}
                >
                  {title}
                </h3>
                <div className={`space-y-4 p-5 text-base leading-relaxed sm:p-6 ${body}`}>
                  {sample}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;