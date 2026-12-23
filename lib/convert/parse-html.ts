import { EMPTY_STYLE, type BlockNode, type InlineNode, type ListItem, type TextStyle } from "./types";

const SKIP_TAGS = new Set([
  "script", "style", "noscript", "template", "iframe", "object",
  "embed", "link", "meta", "head", "svg", "math",
]);

const CONTAINER_TAGS = new Set([
  "p", "div", "section", "article", "blockquote", "li",
  "thead", "tbody", "tr", "html", "body",
]);

const BLOCK_SELECTOR = "p,div,ul,ol,pre,table,blockquote,h1,h2,h3,h4,h5,h6";
const SAFE_HREF = /^(https?:|mailto:)/i;

function applyTagStyle(tag: string, element: Element, style: TextStyle): TextStyle {
  const next = { ...style };
  if (tag === "strong" || tag === "b") next.bold = true;
  if (tag === "em" || tag === "i") next.italic = true;
  if (tag === "u") next.underline = true;
  if (tag === "s" || tag === "strike" || tag === "del") next.strike = true;

  const css = element.getAttribute("style") ?? "";
  if (/font-weight\s*:\s*(bold|[6-9]00)/i.test(css)) next.bold = true;
  else if (/font-weight\s*:\s*(normal|400)/i.test(css)) next.bold = false;
  if (/font-style\s*:\s*italic/i.test(css)) next.italic = true;
  else if (/font-style\s*:\s*normal/i.test(css)) next.italic = false;
  if (/text-decoration[^;]*underline/i.test(css)) next.underline = true;
  if (/text-decoration[^;]*line-through/i.test(css)) next.strike = true;
  return next;
}

function pushText(target: InlineNode[], text: string, style: TextStyle) {
  if (!text) return;
  const last = target[target.length - 1];
  if (
    last &&
    last.style.bold === style.bold &&
    last.style.italic === style.italic &&
    last.style.underline === style.underline &&
    last.style.strike === style.strike
  ) {
    last.text += text;
    return;
  }
  target.push({ text, style: { ...style } });
}

function breakLine(target: InlineNode[]) {
  const text = target.map((node) => node.text).join("");
  if (text.trim() && !/\n[ \t]*$/.test(text)) pushText(target, "\n", EMPTY_STYLE);
}

function trimInline(nodes: InlineNode[]): InlineNode[] {
  const result = nodes.map((node) => ({ ...node }));
  while (result.length && !(result[0].text = result[0].text.trimStart())) result.shift();
  while (result.length) {
    const last = result[result.length - 1];
    last.text = last.text.trimEnd();
    if (last.text) break;
    result.pop();
  }
  return result;
}

const bareUrl = (value: string) =>
  value.replace(/^(https?:\/\/|mailto:)/i, "").replace(/\/$/, "");

function collectInline(node: Node, style: TextStyle, target: InlineNode[]) {
  if (node.nodeType === Node.TEXT_NODE) {
    pushText(target, node.textContent ?? "", style);
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return;

  const element = node as Element;
  const tag = element.tagName.toLowerCase();
  if (SKIP_TAGS.has(tag)) return;

  if (tag === "br") {
    pushText(target, "\n", style);
    return;
  }

  if (tag === "code" && element.parentElement?.tagName.toLowerCase() !== "pre") {
    pushText(target, element.textContent ?? "", EMPTY_STYLE);
    return;
  }

  if (tag === "p" || tag === "div") breakLine(target);

  const nextStyle = applyTagStyle(tag, element, style);
  for (const child of Array.from(element.childNodes)) {
    collectInline(child, nextStyle, target);
  }

  if (tag === "a") {
    const href = element.getAttribute("href")?.trim() ?? "";
    if (!SAFE_HREF.test(href)) return;
    const label = (element.textContent ?? "").trim();
    const url = href.replace(/^mailto:/i, "");
    if (!label) pushText(target, url, EMPTY_STYLE);
    else if (!label.includes(bareUrl(href))) pushText(target, ` (${url})`, EMPTY_STYLE);
  }
}

function parseList(element: Element, ordered: boolean, style: TextStyle): BlockNode {
  const items: ListItem[] = [];

  for (const child of Array.from(element.children)) {
    const childTag = child.tagName.toLowerCase();

    // Some editors put a nested list beside the <li>, not inside it.
    if ((childTag === "ul" || childTag === "ol") && items.length) {
      items[items.length - 1].blocks.push(parseList(child, childTag === "ol", style));
      continue;
    }
    if (childTag !== "li") continue;

    const itemStyle = applyTagStyle("li", child, style);
    const inline: InlineNode[] = [];
    const blocks: BlockNode[] = [];

    for (const liChild of Array.from(child.childNodes)) {
      const tag = liChild.nodeName.toLowerCase();
      if (tag === "ul" || tag === "ol") {
        blocks.push(parseList(liChild as Element, tag === "ol", itemStyle));
      } else {
        collectInline(liChild, itemStyle, inline);
      }
    }

    items.push({ children: trimInline(inline), blocks });
  }

  return { type: "list", ordered, items };
}

function parseTable(element: Element): BlockNode {
  const rows = Array.from(element.querySelectorAll("tr"))
    .map((row) => Array.from(row.children, (cell) => (cell.textContent ?? "").trim()))
    .filter((cells) => cells.length > 0);
  return { type: "table", rows };
}

function parseBlocks(parent: Node, blocks: BlockNode[], style: TextStyle) {
  let pending: InlineNode[] = [];

  const flushPending = () => {
    if (pending.some((node) => node.text.trim())) {
      blocks.push({ type: "paragraph", children: pending });
    }
    pending = [];
  };

  for (const node of Array.from(parent.childNodes)) {
    if (node.nodeType !== Node.ELEMENT_NODE) {
      collectInline(node, style, pending);
      continue;
    }

    const element = node as Element;
    const tag = element.tagName.toLowerCase();
    if (SKIP_TAGS.has(tag)) continue;

    if (tag === "ul" || tag === "ol") {
      flushPending();
      blocks.push(parseList(element, tag === "ol", style));
    } else if (/^h[1-6]$/.test(tag)) {
      flushPending();
      const children: InlineNode[] = [];
      collectInline(element, EMPTY_STYLE, children);
      blocks.push({
        type: "heading",
        children: children.map((child) => ({ ...child, style: EMPTY_STYLE })),
      });
    } else if (tag === "pre") {
      flushPending();
      blocks.push({ type: "code", text: element.textContent ?? "" });
    } else if (tag === "table") {
      flushPending();
      blocks.push(parseTable(element));
    } else if (CONTAINER_TAGS.has(tag) || element.querySelector(BLOCK_SELECTOR)) {
      flushPending();
      parseBlocks(element, blocks, applyTagStyle(tag, element, style));
    } else {
      collectInline(element, style, pending);
    }
  }

  flushPending();
}

export function parseHtml(html: string): BlockNode[] {
  const document = new DOMParser().parseFromString(html, "text/html");
  const blocks: BlockNode[] = [];
  parseBlocks(document.body, blocks, EMPTY_STYLE);
  return blocks;
}