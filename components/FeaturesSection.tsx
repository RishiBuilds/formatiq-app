import {
  Bold,
  Copy,
  HardDrive,
  Italic,
  Keyboard,
  Link2,
  List,
  Strikethrough,
  Underline,
} from "lucide-react";
import { TiltCard } from "./TiltCard";

const FORMAT_SAMPLES = [
  { icon: Bold, label: "Bold", before: "Launch", after: "𝗟𝗮𝘂𝗻𝗰𝗵" },
  { icon: Italic, label: "Italic", before: "Story", after: "𝘚𝘵𝘰𝘳𝘺" },
  { icon: Underline, label: "Underline", before: "Focus", after: "F̲o̲c̲u̲s̲" },
  { icon: Strikethrough, label: "Strikethrough", before: "Later", after: "L̶a̶t̶e̶r̶" },
];

const SHORTCUT_KEYS = ["Ctrl/Cmd+B", "I", "U", "Shift+X"];

const SMALL_TILES = [
  {
    icon: Keyboard,
    title: "Keyboard shortcuts",
    description:
      "Toggle bold, italic, underline, strikethrough, undo and redo from the keyboard.",
    detail: null,
    isKeycaps: true,
  },
  {
    icon: List,
    title: "Lists",
    description:
      "Turn pasted HTML or Markdown bullet and numbered lists into plain-text markers.",
    detail: "• Bullet   1. Numbered",
    isKeycaps: false,
  },
  {
    icon: HardDrive,
    title: "Local drafts",
    description:
      "Your draft can stay saved in localStorage on this device. Clear removes it.",
    detail: "Browser only · no server",
    isKeycaps: false,
  },
  {
    icon: Copy,
    title: "Plain-text copy",
    description:
      "Copy an unstyled plain-text version alongside the styled Unicode output.",
    detail: "𝗛𝗶  →  Hi",
    isKeycaps: false,
  },
  {
    icon: Link2,
    title: "Protected links & hashtags",
    description:
      "URLs, email addresses, mentions, hashtags, emoji and non-Latin scripts stay untouched.",
    detail: "#BuildInPublic · https://…",
    isKeycaps: false,
  },
];

const FeaturesSection = () => {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="border-b-[3px] border-border bg-yellow py-12 text-accent-ink lg:py-16"
    >
      <div className="section-container">
        <div className="mb-8 max-w-2xl space-y-2">
          <span className="inline-block rounded-[4px] border-[3px] border-black bg-[#fffdf5] px-2.5 py-0.5 font-mono text-xs font-bold text-black">
            Features
          </span>
          <h2
            id="features-heading"
            className="font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] tracking-tight"
          >
            What Formatiq handles
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Large formatting tile */}
          <TiltCard
            maxDeg={3}
            className="flex flex-col justify-between rounded-[4px] border-[3px] border-black bg-[#fffdf5] p-5 text-black shadow-[6px_6px_0_#000] md:col-span-2 lg:row-span-2 lg:p-6"
          >
            <div>
              <span className="inline-block rounded-[4px] border-2 border-black bg-[#f2efe4] px-2.5 py-0.5 font-mono text-xs font-bold text-black">
                Formatting
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold leading-tight sm:text-3xl">
                Unicode styles for inline emphasis
              </h3>
              <p className="mt-2 max-w-[52ch] text-pretty text-base leading-relaxed text-[#3a3a35]">
                Maps bold and italic letters to Unicode lookalikes, and adds
                combining marks for underline and strikethrough. Styled Unicode
                can affect screen readers and search, so use it sparingly.
              </p>
            </div>

            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {FORMAT_SAMPLES.map(({ icon: Icon, label, before, after }) => (
                <li
                  key={label}
                  className="rounded-[4px] border-[3px] border-black bg-[#f2efe4] p-4"
                >
                  <div className="flex items-center gap-2 font-display text-base font-bold">
                    <Icon className="size-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    {label}
                  </div>
                  <p
                    aria-hidden="true"
                    className="mt-3 flex flex-wrap items-center gap-2 font-unicode text-lg"
                  >
                    <span>{before}</span>
                    <span>→</span>
                    <span className="rounded-[4px] border-2 border-black bg-[#ffd60a] px-2 py-0.5 font-semibold">
                      {after}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </TiltCard>

          {/* 5 smaller tiles */}
          {SMALL_TILES.map(({ icon: Icon, title, description, detail, isKeycaps }) => (
            <TiltCard
              key={title}
              maxDeg={4}
              className="flex flex-col justify-between rounded-[4px] border-[3px] border-black bg-[#fffdf5] p-5 text-black shadow-[6px_6px_0_#000]"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] border-2 border-black bg-[#f2efe4] text-black">
                    <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-bold leading-tight">
                    {title}
                  </h3>
                </div>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-[#3a3a35]">
                  {description}
                </p>
              </div>
              {isKeycaps ? (
                <p className="mt-4 flex flex-wrap gap-1.5" aria-label="Shortcut keys: Ctrl or Cmd plus B, I, U, or Shift plus X">
                  {SHORTCUT_KEYS.map((key) => (
                    <kbd
                      key={key}
                      className="rounded-[4px] border-2 border-black bg-[#f2efe4] px-2 py-1 font-mono text-xs font-bold leading-none text-black shadow-[2px_2px_0_#000]"
                    >
                      {key}
                    </kbd>
                  ))}
                </p>
              ) : (
                <p className="mt-4 rounded-[4px] border-2 border-black bg-[#f2efe4] px-2.5 py-1.5 font-mono text-xs font-semibold">
                  {detail}
                </p>
              )}
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
