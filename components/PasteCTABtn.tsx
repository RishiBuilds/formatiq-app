"use client";

import { ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

export function scrollToTool() {
  const target = document.getElementById("tool-section");
  if (!target) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  target
    .querySelector<HTMLElement>('[contenteditable="true"], textarea')
    ?.focus({ preventScroll: true });

  target.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
}

type PasteCTABtnProps = {
  size?: "sm" | "default" | "lg" | "xl";
  className?: string;
};

export default function PasteCTABtn({ size = "xl", className }: PasteCTABtnProps) {
  return (
    <Button
      type="button"
      variant="hero"
      size={size}
      className={cn("group", className)}
      onClick={scrollToTool}
    >
      Paste your post
      <ArrowDownRight
        aria-hidden="true"
        strokeWidth={2.5}
        className="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:translate-y-0.5"
      />
    </Button>
  );
}