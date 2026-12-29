import { describe, expect, it } from "vitest";
import { styleText } from "@/lib/convert/unicode";
import { LINKEDIN_POST_LIMIT } from "./draft";
import { analyzePost, FIRST_LINE_SOFT_LIMIT } from "./post-check";

describe("analyzePost", () => {
  it("returns empty status for whitespace-only content", () => {
    const summary = analyzePost("   ", "   \n  ");

    expect(summary.lengthStatus).toBe("empty");
    expect(summary.firstLineStatus).toBe("empty");
    expect(summary.wordCount).toBe(0);
    expect(summary.lineCount).toBe(0);
    expect(summary.hasStyledUnicode).toBe(false);
  });

  it("counts words, lines, hashtags, links, and mentions accurately", () => {
    const plain = [
      "Launching today with @team!",
      "Read more at https://example.com and www.formatiq.app",
      "Email me at test@example.com #launch #nextjs",
    ].join("\n");
    const styled = `${styleText("Launching", { bold: true })} today`;

    const summary = analyzePost(styled, plain);

    expect(summary.lengthStatus).toBe("ok");
    expect(summary.firstLineStatus).toBe("ok");
    expect(summary.lineCount).toBe(3);
    expect(summary.hashtagCount).toBe(2);
    expect(summary.linkCount).toBe(2);
    expect(summary.mentionCount).toBe(1);
    expect(summary.hasStyledUnicode).toBe(true);
    expect(summary.styledCount).toBe(9);
  });

  it("warns when first line exceeds soft limit", () => {
    const longHook = "a".repeat(FIRST_LINE_SOFT_LIMIT + 1);
    const summary = analyzePost(longHook, longHook);

    expect(summary.firstLineLength).toBe(FIRST_LINE_SOFT_LIMIT + 1);
    expect(summary.firstLineStatus).toBe("warn");
  });

  it("marks status as warn at 90% and over beyond LinkedIn limit", () => {
    const warnText = "a".repeat(Math.ceil(LINKEDIN_POST_LIMIT * 0.9));
    expect(analyzePost(warnText, warnText).lengthStatus).toBe("warn");

    const overText = "a".repeat(LINKEDIN_POST_LIMIT + 5);
    const overSummary = analyzePost(overText, overText);
    expect(overSummary.lengthStatus).toBe("over");
    expect(overSummary.remaining).toBe(-5);
    expect(overSummary.percent).toBe(100);
  });
});
