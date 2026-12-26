import { parseMarkdown } from "@/lib/convert/parse-markdown";
import type { BlockNode, InlineNode } from "@/lib/convert/types";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderInlineHtml(nodes: InlineNode[]): string {
  return nodes
    .map(({ text, style }) => {
      let out = escapeHtml(text).replace(/\n/g, "<br>");
      if (style.strike) out = `<s>${out}</s>`;
      if (style.underline) out = `<u>${out}</u>`;
      if (style.italic) out = `<em>${out}</em>`;
      if (style.bold) out = `<strong>${out}</strong>`;
      return out;
    })
    .join("");
}

function renderBlockHtml(block: BlockNode): string {
  switch (block.type) {
    case "paragraph":
      return `<p>${renderInlineHtml(block.children)}</p>`;
    case "heading":
      return `<p>${renderInlineHtml(block.children)}</p>`;
    case "code":
      return `<pre>${escapeHtml(block.text)}</pre>`;
    case "table":
      return block.rows
        .map((row) => `<p>${row.map(escapeHtml).join(" | ")}</p>`)
        .join("");
    case "list": {
      const tag = block.ordered ? "ol" : "ul";
      const items = block.items
        .map((item) => {
          const text = renderInlineHtml(item.children);
          const nested = item.blocks.map(renderBlockHtml).join("");
          return `<li>${text}${nested}</li>`;
        })
        .join("");
      return `<${tag}>${items}</${tag}>`;
    }
  }
}

export function markdownToHtml(markdown: string): string {
  if (!markdown) return "";
  const blocks = parseMarkdown(markdown);
  if (blocks.length === 0) {
    return escapeHtml(markdown).replace(/\r?\n/g, "<br>");
  }
  return blocks.map(renderBlockHtml).join("");
}
