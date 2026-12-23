import { parseHtml } from "./parse-html";
import { parseMarkdown } from "./parse-markdown";
import { renderBlocks, renderPlainBlocks } from "./render";
import type { ConvertInput } from "./types";

export type { ConvertInput } from "./types";

function parseInput({ html, text }: ConvertInput) {
  if (html?.trim()) {
    const blocks = parseHtml(html);
    if (blocks.length > 0) return blocks;
  }
  return parseMarkdown(text ?? "");
}

export function convertPaste(input: ConvertInput): string {
  return renderBlocks(parseInput(input));
}

export function convertPlainPaste(input: ConvertInput): string {
  return renderPlainBlocks(parseInput(input));
}