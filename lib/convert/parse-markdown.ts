import { EMPTY_STYLE, type BlockNode, type InlineNode, type ListItem, type TextStyle } from "./types";

const INLINE_SOURCE = [
  /\\([\\`*_~[\]()#+\-.!|])/, // 1 escaped character
  /`([^`]+)`/, // 2 code
  /\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)/, // 3 label, 4 href
  /(https?:\/\/[^\s<>]*[^\s<>.,;:!?)\]*_~'"]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+|[@#][\p{L}\p{M}\p{N}]+(?:_[\p{L}\p{M}\p{N}]+)*)/u, // 5 keep as is
  /\*\*\*(?=\S)([\s\S]*?\S)\*\*\*/, // 6 bold italic
  /\*\*(?=\S)([\s\S]*?\S)\*\*(?!\*)/, // 7 bold
  /(?<![\p{L}\p{N}_])__(?=\S)([\s\S]*?\S)__(?![\p{L}\p{N}_])/u, // 8 bold
  /~~(?=\S)([\s\S]*?\S)~~/, // 9 strike
  /\*(?![\s*])((?:\*\*[^*]+\*\*|[^*])+)(?<!\s)\*(?!\*)/, // 10 italic
  /(?<![\p{L}\p{N}_])_(?![\s_])([\s\S]*?[^\s_])_(?![\p{L}\p{N}_])/u, // 11 italic
]
  .map((part) => part.source)
  .join("|");

function pushText(target: InlineNode[], text: string, style: TextStyle) {
  if (text) target.push({ text, style: { ...style } });
}

function parseInline(text: string, style: TextStyle = EMPTY_STYLE): InlineNode[] {
  const nodes: InlineNode[] = [];
  let lastIndex = 0;

  // A new RegExp per call keeps recursion safe.
  for (const match of text.matchAll(new RegExp(INLINE_SOURCE, "gu"))) {
    const index = match.index ?? 0;
    const [token, escaped, code, label, href, kept, boldItalic, bold1, bold2, strike, italic1, italic2] = match;
    pushText(nodes, text.slice(lastIndex, index), style);

    if (escaped) pushText(nodes, escaped, style);
    else if (code) pushText(nodes, code, EMPTY_STYLE);
    else if (label) {
      nodes.push(...parseInline(label, style));
      if (!label.includes(href)) pushText(nodes, ` (${href})`, EMPTY_STYLE);
    } else if (kept) pushText(nodes, kept, EMPTY_STYLE);
    else if (boldItalic) nodes.push(...parseInline(boldItalic, { ...style, bold: true, italic: true }));
    else if (bold1 || bold2) nodes.push(...parseInline(bold1 || bold2, { ...style, bold: true }));
    else if (strike) nodes.push(...parseInline(strike, { ...style, strike: true }));
    else nodes.push(...parseInline(italic1 || italic2, { ...style, italic: true }));

    lastIndex = index + token.length;
  }

  pushText(nodes, text.slice(lastIndex), style);
  return nodes;
}

const indentOf = (line: string) => line.match(/^\s*/)![0].replace(/\t/g, "  ").length;
const isFence = (line: string) => /^\s*```/.test(line);
const isHeading = (line: string) => /^#{1,6}\s+/.test(line);

function listMatch(line: string) {
  const match = line.match(/^\s*([-*+]|\d+[.)])\s+(.*)$/);
  if (!match) return null;
  return { indent: indentOf(line), ordered: /^\d/.test(match[1]), text: match[2] };
}

function parseList(lines: string[], start: number): { block: BlockNode; next: number } {
  const first = listMatch(lines[start])!;
  const items: ListItem[] = [];
  let index = start;

  while (index < lines.length) {
    if (!lines[index].trim()) {
      let ahead = index;
      while (ahead < lines.length && !lines[ahead].trim()) ahead += 1;
      const item = ahead < lines.length ? listMatch(lines[ahead]) : null;
      const continues =
        item &&
        (item.indent > first.indent ||
          (item.indent === first.indent && item.ordered === first.ordered));
      if (!continues) break;
      index = ahead;
    }

    const parsed = listMatch(lines[index]);
    if (parsed) {
      if (parsed.indent < first.indent) break;
      if (parsed.indent > first.indent) {
        const nested = parseList(lines, index);
        items[items.length - 1].blocks.push(nested.block);
        index = nested.next;
        continue;
      }
      if (parsed.ordered !== first.ordered) break;
      items.push({ children: parseInline(parsed.text), blocks: [] });
    } else {

      if (indentOf(lines[index]) <= first.indent || isFence(lines[index])) break;
      items[items.length - 1].children.push(...parseInline(`\n${lines[index].trim()}`));
    }
    index += 1;
  }

  return { block: { type: "list", ordered: first.ordered, items }, next: index };
}

function isTableSeparator(line: string): boolean {
  return /^\s*\|?(\s*:?-+:?\s*\|)+\s*(:?-+:?\s*\|?)?\s*$/.test(line);
}

function startsTable(lines: string[], index: number): boolean {
  return lines[index].includes("|") && isTableSeparator(lines[index + 1] ?? "");
}

function parseTable(lines: string[], start: number): { block: BlockNode; next: number } {
  const rows: string[][] = [];
  let index = start;

  while (index < lines.length && lines[index].includes("|")) {
    if (!isTableSeparator(lines[index])) {
      const cells = lines[index].trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/);
      rows.push(cells.map((cell) => parseInline(cell.trim()).map((node) => node.text).join("")));
    }
    index += 1;
  }

  return { block: { type: "table", rows }, next: index };
}

export function parseMarkdown(markdown: string): BlockNode[] {
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const blocks: BlockNode[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];

    if (!line.trim()) {
      index += 1;
    } else if (isFence(line)) {
      const code: string[] = [];
      index += 1;
      while (index < lines.length && !isFence(lines[index])) code.push(lines[index++]);
      index += 1;
      blocks.push({ type: "code", text: code.join("\n") });
    } else if (isHeading(line)) {
      const children = parseInline(line.replace(/^#{1,6}\s+/, ""));
      blocks.push({
        type: "heading",
        children: children.map((child) => ({ ...child, style: EMPTY_STYLE })),
      });
      index += 1;
    } else if (startsTable(lines, index)) {
      const table = parseTable(lines, index);
      blocks.push(table.block);
      index = table.next;
    } else if (listMatch(line)) {
      const list = parseList(lines, index);
      blocks.push(list.block);
      index = list.next;
    } else {
      const paragraph = [line.trimEnd()];
      index += 1;
      while (
        index < lines.length &&
        lines[index].trim() &&
        !listMatch(lines[index]) &&
        !isHeading(lines[index]) &&
        !isFence(lines[index]) &&
        !startsTable(lines, index)
      ) {
        paragraph.push(lines[index++].trimEnd());
      }
      blocks.push({ type: "paragraph", children: parseInline(paragraph.join("\n")) });
    }
  }

  return blocks;
}