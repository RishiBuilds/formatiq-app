import { graphemes, styleGrapheme } from "./unicode";
import { isProtectedGrapheme, splitProtectedText } from "./protect";
import type { BlockNode, InlineNode, ListItem, TextStyle } from "./types";

type ListBlock = Extract<BlockNode, { type: "list" }>;

function renderInline(nodes: InlineNode[], plain: boolean): string {
  return nodes
    .map(({ text, style }) => {
      if (plain) return text;
      return splitProtectedText(text)
        .map((part) =>
          part.protect
            ? part.text
            : graphemes(part.text)
                .map((g) => (isProtectedGrapheme(g) ? g : styleGrapheme(g, style)))
                .join(""),
        )
        .join("");
    })
    .join("");
}

function renderListItem(item: ListItem, marker: string, depth: number, plain: boolean): string {
  const indent = "  ".repeat(depth);
  const hanging = `\n${indent}${" ".repeat(marker.length + 1)}`;
  const text = renderInline(item.children, plain).replace(/\n/g, hanging);
  const nested = item.blocks.map((block) => renderBlock(block, depth + 1, plain));
  return [`${indent}${marker} ${text}`.trimEnd(), ...nested].join("\n");
}

function renderList(block: ListBlock, depth: number, plain: boolean): string {
  return block.items
    .map((item, index) =>
      renderListItem(item, block.ordered ? `${index + 1}.` : "•", depth, plain),
    )
    .join("\n");
}

function renderBlock(block: BlockNode, depth: number, plain: boolean): string {
  switch (block.type) {
    case "paragraph":
      return renderInline(block.children, plain).replace(/\n{3,}/g, "\n\n").trim();
    case "heading":
      return renderInline(block.children, true).trim();
    case "code":
      return block.text.replace(/^\n+|\n+$/g, "");
    case "table":
      return block.rows.map((row) => row.join(" | ")).join("\n");
    case "list":
      return renderList(block, depth, plain);
  }
}

function render(blocks: BlockNode[], plain: boolean): string {
  return blocks
    .map((block) => renderBlock(block, 0, plain))
    .filter(Boolean)
    .join("\n\n");
}

export function renderBlocks(blocks: BlockNode[]): string {
  return render(blocks, false);
}

export function renderPlainBlocks(blocks: BlockNode[]): string {
  return render(blocks, true);
}

export type { TextStyle };