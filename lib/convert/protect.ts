const PROTECTED_PATTERN =
  /https?:\/\/[^\s]+|www\.[^\s]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|@[A-Za-z0-9_]+|#[\p{L}\p{N}_]+/gu;

const EMOJI_PATTERN = /\p{Extended_Pictographic}|\p{Emoji_Presentation}/u;
const HINDI_PATTERN = /\p{Script=Devanagari}/u;
const CJK_PATTERN =
  /\p{Script=Han}|\p{Script=Hiragana}|\p{Script=Katakana}|\p{Script=Hangul}/u;

export function isProtectedGrapheme(grapheme: string): boolean {
  return (
    EMOJI_PATTERN.test(grapheme) ||
    HINDI_PATTERN.test(grapheme) ||
    CJK_PATTERN.test(grapheme)
  );
}

export function splitProtectedText(text: string): Array<{ text: string; protect: boolean }> {
  const parts: Array<{ text: string; protect: boolean }> = [];
  let lastIndex = 0;

  for (const match of text.matchAll(PROTECTED_PATTERN)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      parts.push({ text: text.slice(lastIndex, index), protect: false });
    }
    parts.push({ text: match[0], protect: true });
    lastIndex = index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push({ text: text.slice(lastIndex), protect: false });
  }

  return parts.length > 0 ? parts : [{ text, protect: false }];
}
