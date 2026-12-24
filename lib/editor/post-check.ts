import { countUtf16, LINKEDIN_POST_LIMIT } from "./draft";

const LINK_PATTERN = /https?:\/\/[^\s]+|www\.[^\s]+/gi;
const HASHTAG_PATTERN = /#[\p{L}\p{N}_]+/gu;
const MENTION_PATTERN = /(?<![A-Za-z0-9._%+-])@[A-Za-z0-9_]+/gu;
const STYLED_CODEPOINT_PATTERN =
  /[\u{1D5D4}-\u{1D607}\u{1D608}-\u{1D63B}\u{1D63C}-\u{1D66F}\u{1D7EC}-\u{1D7F5}]/gu;
const COMBINING_MARK_PATTERN = /[\u0332\u0336]/g;

export const FIRST_LINE_SOFT_LIMIT = 210;

export type PostCheckStatus = "empty" | "ok" | "warn" | "over";

export type PostCheckSummary = {
  charCount: number;
  limit: number;
  percent: number;
  remaining: number;
  lengthStatus: PostCheckStatus;
  wordCount: number;
  lineCount: number;
  firstLineLength: number;
  firstLineStatus: PostCheckStatus;
  hashtagCount: number;
  linkCount: number;
  mentionCount: number;
  styledCount: number;
  hasStyledUnicode: boolean;
};

export function analyzePost(
  styledOutput: string,
  plainOutput: string,
): PostCheckSummary {
  const charCount = countUtf16(styledOutput);
  const remaining = LINKEDIN_POST_LIMIT - charCount;
  const percent = Math.min(100, Math.round((charCount / LINKEDIN_POST_LIMIT) * 100));

  const trimmedPlain = plainOutput.trim();
  const isEmpty = trimmedPlain.length === 0;

  let lengthStatus: PostCheckStatus = "empty";
  if (!isEmpty) {
    if (charCount > LINKEDIN_POST_LIMIT) lengthStatus = "over";
    else if (percent >= 90) lengthStatus = "warn";
    else lengthStatus = "ok";
  }

  const wordCount = isEmpty ? 0 : trimmedPlain.split(/\s+/).length;
  const nonEmptyLines = isEmpty
    ? []
    : plainOutput
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
  const lineCount = nonEmptyLines.length;
  const firstLineLength = nonEmptyLines[0]?.length ?? 0;

  let firstLineStatus: PostCheckStatus = "empty";
  if (firstLineLength > 0) {
    firstLineStatus = firstLineLength > FIRST_LINE_SOFT_LIMIT ? "warn" : "ok";
  }

  const hashtagCount = (plainOutput.match(HASHTAG_PATTERN) ?? []).length;
  const linkCount = (plainOutput.match(LINK_PATTERN) ?? []).length;
  const mentionCount = (plainOutput.match(MENTION_PATTERN) ?? []).length;

  const styledChars = (styledOutput.match(STYLED_CODEPOINT_PATTERN) ?? []).length;
  const combiningMarks = (styledOutput.match(COMBINING_MARK_PATTERN) ?? []).length;
  const styledCount = styledChars + combiningMarks;

  return {
    charCount,
    limit: LINKEDIN_POST_LIMIT,
    percent,
    remaining,
    lengthStatus,
    wordCount,
    lineCount,
    firstLineLength,
    firstLineStatus,
    hashtagCount,
    linkCount,
    mentionCount,
    styledCount,
    hasStyledUnicode: styledCount > 0,
  };
}
