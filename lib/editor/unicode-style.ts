import { graphemes } from "@/lib/convert/unicode";
import type { TextStyle } from "@/lib/convert/types";
import { EMPTY_STYLE } from "@/lib/convert/types";

const BOLD_UPPER = 0x1d5d4;
const BOLD_LOWER = 0x1d5ee;
const BOLD_DIGIT = 0x1d7ec;
const ITALIC_UPPER = 0x1d608;
const ITALIC_LOWER = 0x1d622;
const BOLD_ITALIC_UPPER = 0x1d63c;
const BOLD_ITALIC_LOWER = 0x1d656;
const ITALIC_SMALL_H = 0x210e;
const UNDERLINE = "\u0332";
const STRIKE = "\u0336";

function inRange(code: number, start: number, length: number): boolean {
  return code >= start && code < start + length;
}

function decodeChar(char: string): { plain: string; bold: boolean; italic: boolean } {
  const code = char.codePointAt(0);
  if (code === undefined) {
    return { plain: char, bold: false, italic: false };
  }

  if (code === ITALIC_SMALL_H) {
    return { plain: "h", bold: false, italic: true };
  }
  if (inRange(code, BOLD_ITALIC_UPPER, 26)) {
    return { plain: String.fromCharCode(65 + (code - BOLD_ITALIC_UPPER)), bold: true, italic: true };
  }
  if (inRange(code, BOLD_ITALIC_LOWER, 26)) {
    return { plain: String.fromCharCode(97 + (code - BOLD_ITALIC_LOWER)), bold: true, italic: true };
  }
  if (inRange(code, BOLD_UPPER, 26)) {
    return { plain: String.fromCharCode(65 + (code - BOLD_UPPER)), bold: true, italic: false };
  }
  if (inRange(code, BOLD_LOWER, 26)) {
    return { plain: String.fromCharCode(97 + (code - BOLD_LOWER)), bold: true, italic: false };
  }
  if (inRange(code, BOLD_DIGIT, 10)) {
    return { plain: String.fromCharCode(48 + (code - BOLD_DIGIT)), bold: true, italic: false };
  }
  if (inRange(code, ITALIC_UPPER, 26)) {
    return { plain: String.fromCharCode(65 + (code - ITALIC_UPPER)), bold: false, italic: true };
  }
  if (inRange(code, ITALIC_LOWER, 26)) {
    return { plain: String.fromCharCode(97 + (code - ITALIC_LOWER)), bold: false, italic: true };
  }

  return { plain: char, bold: false, italic: false };
}

// Characters that can safely carry underline or strikethrough marks.
const MARKABLE = /^[\p{Script=Latin}\p{P}\p{Zs}0-9$+<=>^`|~]/u;

function canTakeStyle(plain: string, key: keyof TextStyle): boolean {
  const base = plain.normalize("NFD");
  if (key === "bold") return /^[A-Za-z0-9]/.test(base);
  if (key === "italic") return /^[A-Za-z]/.test(base);
  return MARKABLE.test(plain) && !plain.includes("\u20e3"); // skip keycap emoji
}

export function readGraphemeStyle(grapheme: string): { plain: string; style: TextStyle } {
  const underline = grapheme.includes(UNDERLINE);
  const strike = grapheme.includes(STRIKE);
  const stripped = grapheme.replaceAll(UNDERLINE, "").replaceAll(STRIKE, "");
  const chars = Array.from(stripped);
  let bold = false;
  let italic = false;
  const plain = chars
    .map((char) => {
      const decoded = decodeChar(char);
      bold = bold || decoded.bold;
      italic = italic || decoded.italic;
      return decoded.plain;
    })
    .join("")
    .replace(/^[A-Za-z]\p{M}+/u, (cluster) => cluster.normalize("NFC"));

  return {
    plain,
    style: { bold, italic, underline, strike },
  };
}

export function unstyleText(text: string): string {
  return graphemes(text)
    .map((grapheme) => readGraphemeStyle(grapheme).plain)
    .join("");
}

export function selectionHasStyle(text: string, key: keyof TextStyle): boolean {
  const relevant = graphemes(text)
    .map(readGraphemeStyle)
    .filter(({ plain }) => plain.trim() && canTakeStyle(plain, key));

  return relevant.length > 0 && relevant.every(({ style }) => style[key]);
}

export function applyStyleToText(text: string, style: TextStyle): string {
  return graphemes(text)
    .map((grapheme) => {
      const current = readGraphemeStyle(grapheme);
      const next: TextStyle = {
        bold: style.bold || current.style.bold,
        italic: style.italic || current.style.italic,
        underline: style.underline || current.style.underline,
        strike: style.strike || current.style.strike,
      };
      return restylePlain(current.plain, next, grapheme);
    })
    .join("");
}

export function toggleStyleOnText(text: string, key: keyof TextStyle): string {
  const remove = selectionHasStyle(text, key);
  return graphemes(text)
    .map((grapheme) => {
      const current = readGraphemeStyle(grapheme);
      const next = { ...current.style, [key]: remove ? false : true };
      return restylePlain(current.plain, next, grapheme);
    })
    .join("");
}

function restylePlain(plain: string, style: TextStyle, original: string): string {
  if (!style.bold && !style.italic && !style.underline && !style.strike) {
    return plain;
  }

  let result = /^[A-Za-z0-9]/.test(plain.normalize("NFD"))
    ? Array.from(plain.normalize("NFD"), (char) => mapLetter(char, style)).join("")
    : plain;

  if (style.underline && canTakeStyle(plain, "underline")) result += UNDERLINE;
  if (style.strike && canTakeStyle(plain, "strike")) result += STRIKE;
  return result || original;
}

function mapLetter(char: string, style: TextStyle): string {
  const code = char.codePointAt(0);
  if (code === undefined) return char;

  if (code >= 65 && code <= 90) {
    const offset = code - 65;
    if (style.bold && style.italic) return String.fromCodePoint(BOLD_ITALIC_UPPER + offset);
    if (style.bold) return String.fromCodePoint(BOLD_UPPER + offset);
    if (style.italic) return String.fromCodePoint(ITALIC_UPPER + offset);
  }

  if (code >= 97 && code <= 122) {
    const offset = code - 97;
    if (style.bold && style.italic) return String.fromCodePoint(BOLD_ITALIC_LOWER + offset);
    if (style.bold) return String.fromCodePoint(BOLD_LOWER + offset);
    if (style.italic) return String.fromCodePoint(ITALIC_LOWER + offset);
  }

  if (style.bold && code >= 48 && code <= 57) {
    return String.fromCodePoint(BOLD_DIGIT + (code - 48));
  }

  return char;
}

export { EMPTY_STYLE };
