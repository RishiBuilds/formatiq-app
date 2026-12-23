import type { TextStyle } from "./types";

const BOLD = [0x1d5d4, 0x1d5ee] as const;
const ITALIC = [0x1d608, 0x1d622] as const;
const BOLD_ITALIC = [0x1d63c, 0x1d656] as const;
const BOLD_DIGIT = 0x1d7ec;
const UNDERLINE = "\u0332";
const STRIKE = "\u0336";

const MARKABLE = /^[\p{Script=Latin}\p{P}\p{Zs}0-9$+<=>^`|~]/u;
const KEYCAP = "\u20e3";

const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });

export function graphemes(text: string): string[] {
  return Array.from(segmenter.segment(text), (part) => part.segment);
}

function mapLetter(char: string, { bold, italic }: TextStyle): string {
  if (!bold && !italic) return char;
  const code = char.charCodeAt(0);

  if (bold && code >= 48 && code <= 57) {
    return String.fromCodePoint(BOLD_DIGIT + code - 48);
  }

  const [upper, lower] = bold && italic ? BOLD_ITALIC : bold ? BOLD : ITALIC;
  if (code >= 65 && code <= 90) return String.fromCodePoint(upper + code - 65);
  if (code >= 97 && code <= 122) return String.fromCodePoint(lower + code - 97);
  return char;
}

export function styleGrapheme(grapheme: string, style: TextStyle): string {
  if (!style.bold && !style.italic && !style.underline && !style.strike) return grapheme;
  if (grapheme.includes(KEYCAP)) return grapheme;

  const decomposed = grapheme.normalize("NFD");
  let result = /^[A-Za-z0-9]/.test(decomposed)
    ? Array.from(decomposed, (char) => mapLetter(char, style)).join("")
    : grapheme;

  if (MARKABLE.test(grapheme)) {
    if (style.underline) result += UNDERLINE;
    if (style.strike) result += STRIKE;
  }
  return result;
}

export function styleText(text: string, style: TextStyle): string {
  return graphemes(text)
    .map((grapheme) => styleGrapheme(grapheme, style))
    .join("");
}