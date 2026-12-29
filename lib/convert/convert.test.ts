import { describe, expect, it } from "vitest";
import { convertPaste, convertPlainPaste } from "./index";
import { isProtectedGrapheme, splitProtectedText } from "./protect";
import { styleText } from "./unicode";

describe("convertPaste and convertPlainPaste", () => {
  it("converts markdown bold and italic to styled Unicode", () => {
    const input = { text: "Hello **world** and *friends*" };
    const styled = convertPaste(input);

    expect(styled).not.toBe("Hello world and friends");
    expect(styled).toContain(styleText("world", { bold: true }));
    expect(styled).toContain(styleText("friends", { italic: true }));
    expect(convertPlainPaste(input)).toBe("Hello world and friends");
  });

  it("prefers HTML input when non-empty", () => {
    const styled = convertPaste({
      html: "<p><strong>HTML</strong> wins</p>",
      text: "Markdown fallback",
    });

    expect(styled).toContain(styleText("HTML", { bold: true }));
    expect(styled).toContain("wins");
    expect(styled).not.toContain("Markdown");
  });

  it("keeps URLs, hashtags, mentions, and emails unstyled", () => {
    const input = {
      text: "**Check https://example.com #launch @rishi hi@example.com**",
    };
    const styled = convertPaste(input);

    expect(styled).toContain("https://example.com");
    expect(styled).toContain("#launch");
    expect(styled).toContain("@rishi");
    expect(styled).toContain("hi@example.com");
  });

  it("falls back to markdown when HTML parses to no blocks", () => {
    const plain = convertPlainPaste({
      html: "   ",
      text: "Fallback line",
    });

    expect(plain).toBe("Fallback line");
  });
});

describe("protect utilities", () => {
  it("splits text into protected and unprotected segments", () => {
    const parts = splitProtectedText("Visit www.example.com with #tag and @user");

    expect(parts).toEqual([
      { text: "Visit ", protect: false },
      { text: "www.example.com", protect: true },
      { text: " with ", protect: false },
      { text: "#tag", protect: true },
      { text: " and ", protect: false },
      { text: "@user", protect: true },
    ]);
  });

  it("protects emojis and non-Latin scripts", () => {
    expect(isProtectedGrapheme("🚀")).toBe(true);
    expect(isProtectedGrapheme("नम")).toBe(true);
    expect(isProtectedGrapheme("漢")).toBe(true);
    expect(isProtectedGrapheme("A")).toBe(false);
  });
});

describe("styleText", () => {
  it("leaves keycap emoji sequences untouched", () => {
    expect(styleText("1️⃣", { bold: true, underline: true })).toBe("1️⃣");
  });
});
