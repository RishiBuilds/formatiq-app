import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Strikethrough,
  Underline,
} from "lucide-react";

const features = [
  { icon: Bold, label: "Bold", before: "Launch", after: "𝗟𝗮𝘂𝗻𝗰𝗵" },
  { icon: Italic, label: "Italic", before: "Story", after: "𝘚𝘵𝘰𝘳𝘺" },
  { icon: Underline, label: "Underline", before: "Focus", after: "F̲o̲c̲u̲s̲" },
  { icon: Strikethrough, label: "Strikethrough", before: "Later", after: "L̶a̶t̶e̶r̶" },
  { icon: List, label: "Bullet points", before: "- Item", after: "• Item" },
  { icon: ListOrdered, label: "Numbered lists", before: "<li>", after: "1. Item" },
];

const glyphFont = { fontFamily: 'system-ui, "Segoe UI Symbol", sans-serif' };

const FeaturesSection = () => {
  return (
    <section
      aria-labelledby="features-heading"
      className="border-b-[3px] border-border bg-yellow py-12 text-accent-ink lg:py-16"
    >
      <div className="section-container">
        <h2
          id="features-heading"
          className="mb-8 font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.05] tracking-tight"
        >
          What gets converted
        </h2>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, label, before, after }) => (
            <li
              key={label}
              className="group rounded-[4px] border-[3px] border-black bg-[#fffdf5] p-4 text-black shadow-[6px_6px_0_#000] motion-safe:transition-[translate,box-shadow] motion-safe:duration-150 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[8px_10px_0_#000]"
            >
              <h3 className="flex items-center gap-2 font-display text-lg font-bold">
                <Icon className="size-5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                {label}
              </h3>

              <p
                aria-hidden="true"
                style={glyphFont}
                className="mt-4 flex items-center gap-3 text-lg"
              >
                <span>{before}</span>
                <span className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1">
                  →
                </span>
                <span className="rounded-[4px] border-2 border-black bg-[#ff5ca8] px-2.5 py-1 font-semibold">
                  {after}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default FeaturesSection;