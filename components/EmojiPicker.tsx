"use client";

import { useRef, useState } from "react";
import { Popover } from "radix-ui";
import { Smile } from "lucide-react";
import { Button } from "@/components/ui/button";

const EMOJIS = [
  { char: "🚀", label: "Rocket" },
  { char: "✨", label: "Sparkles" },
  { char: "💡", label: "Light bulb" },
  { char: "🔥", label: "Fire" },
  { char: "✅", label: "Check mark" },
  { char: "👉", label: "Point right" },
  { char: "👇", label: "Point down" },
  { char: "🎯", label: "Target" },
  { char: "📌", label: "Pushpin" },
  { char: "⚡", label: "Lightning" },
  { char: "🙌", label: "Raising hands" },
  { char: "💬", label: "Speech bubble" },
  { char: "🧵", label: "Thread" },
  { char: "📈", label: "Chart increasing" },
  { char: "🛠️", label: "Tools" },
  { char: "💻", label: "Laptop" },
  { char: "🧠", label: "Brain" },
  { char: "❤️", label: "Red heart" },
  { char: "👏", label: "Clapping hands" },
  { char: "🤝", label: "Handshake" },
  { char: "⏳", label: "Hourglass" },
  { char: "🔑", label: "Key" },
  { char: "⭐", label: "Star" },
  { char: "🎉", label: "Party popper" },
];

type EmojiPickerProps = {
  onSelect: (emoji: string) => void;
};

export function EmojiPicker({ onSelect }: EmojiPickerProps) {
  const [open, setOpen] = useState(false);
  const pickedRef = useRef(false);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Insert emoji"
          title="Insert emoji"
          onMouseDown={(event) => event.preventDefault()}
        >
          <Smile strokeWidth={2} aria-hidden="true" />
        </Button>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          align="start"
          sideOffset={8}
          aria-label="Emoji picker"
          onCloseAutoFocus={(event) => {
            if (pickedRef.current) {
              event.preventDefault();
              pickedRef.current = false;
            }
          }}
          style={{ transformOrigin: "var(--radix-popover-content-transform-origin)" }}
          className="z-50 w-64 rounded-[4px] border-[3px] border-border bg-popover p-2.5 text-popover-foreground shadow-[4px_4px_0_var(--shadow-color)] motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in motion-safe:data-[state=open]:zoom-in-95 motion-safe:data-[state=open]:duration-150 motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out motion-safe:data-[state=closed]:zoom-out-95 motion-safe:data-[state=closed]:duration-120"
        >
          <p className="mb-2 text-sm font-semibold text-muted-foreground">
            Insert emoji
          </p>
          <div className="grid grid-cols-6 gap-1">
            {EMOJIS.map(({ char, label }) => (
              <button
                key={char}
                type="button"
                aria-label={`Insert ${label} emoji`}
                title={label}
                onClick={() => {
                  pickedRef.current = true;
                  onSelect(char);
                  setOpen(false);
                }}
                className="flex size-9 items-center justify-center rounded-[4px] border-2 border-transparent text-lg transition-colors hover:border-border hover:bg-yellow focus-visible:border-border focus-visible:bg-yellow focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
              >
                {char}
              </button>
            ))}
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
