import type { TextStyle } from "@/lib/convert/types";
import { selectionHasStyle, toggleStyleOnText, unstyleText } from "./unicode-style";

const INLINE_STYLE_SELECTOR = "strong, b, em, i, u, s, strike, del";

const STYLE_TAGS: Record<keyof TextStyle, string[]> = {
  bold: ["strong", "b"],
  italic: ["em", "i"],
  underline: ["u"],
  strike: ["s", "strike", "del"],
};

function closestTag(node: Node | null, tags: string[], root: HTMLElement): HTMLElement | null {
  let current = node;
  while (current && current !== root) {
    if (current instanceof HTMLElement && tags.includes(current.tagName.toLowerCase())) {
      return current;
    }
    current = current.parentNode;
  }
  return null;
}

function selectedTextNodes(range: Range, root: HTMLElement): Text[] {
  const { startContainer, startOffset, endContainer, endOffset } = range;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const candidates: Text[] = [];
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if (range.intersectsNode(node)) candidates.push(node);
  }

  return candidates.flatMap((node) => {
    const start = node === startContainer ? startOffset : 0;
    const end = node === endContainer ? endOffset : node.length;
    if (start >= end || !node.data.slice(start, end).trim()) return [];
    if (end < node.length) node.splitText(end);
    return [start > 0 ? node.splitText(start) : node];
  });
}

function liftOut(node: Node, wrapper: HTMLElement) {
  const tailRange = document.createRange();
  tailRange.setStartAfter(node);
  tailRange.setEndAfter(wrapper);
  const tail = tailRange.extractContents();

  const headRange = document.createRange();
  headRange.setStartBefore(wrapper);
  headRange.setEndBefore(node);
  const head = headRange.extractContents();

  const hasContent = (f: DocumentFragment) => Boolean(f.textContent || f.querySelector("br"));
  if (hasContent(head)) wrapper.before(head);
  if (hasContent(tail)) wrapper.after(tail);
  wrapper.replaceWith(...Array.from(wrapper.childNodes));
}

export function getSelectionText(): string {
  return window.getSelection()?.toString() ?? "";
}

export function selectionHasHtmlStyle(editor: HTMLElement, key: keyof TextStyle): boolean {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return false;
  return Boolean(closestTag(selection.anchorNode, STYLE_TAGS[key], editor));
}

export function toggleInlineStyle(editor: HTMLElement, key: keyof TextStyle): boolean {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return false;

  const range = selection.getRangeAt(0);
  if (!editor.contains(range.commonAncestorContainer)) return false;

  const nodes = selectedTextNodes(range, editor);
  if (nodes.length === 0) return false;

  const tags = STYLE_TAGS[key];
  const isStyled = (node: Text) =>
    Boolean(closestTag(node, tags, editor)) || selectionHasStyle(node.data, key);
  const remove = nodes.every(isStyled);

  for (const node of nodes) {
    if (remove) {
      let wrapper = closestTag(node, tags, editor);
      while (wrapper) {
        liftOut(node, wrapper);
        wrapper = closestTag(node, tags, editor);
      }
      if (selectionHasStyle(node.data, key)) node.data = toggleStyleOnText(node.data, key);
    } else if (!isStyled(node)) {
      node.data = toggleStyleOnText(node.data, key);
    }
  }

  const next = document.createRange();
  next.setStartBefore(nodes[0]);
  next.setEndAfter(nodes[nodes.length - 1]);
  selection.removeAllRanges();
  selection.addRange(next);
  editor.normalize();
  return true;
}

export function toggleList(editor: HTMLElement, ordered: boolean) {
  editor.focus();
  document.execCommand(ordered ? "insertOrderedList" : "insertUnorderedList");
}

export function insertHtmlAtCursor(editor: HTMLElement, html: string) {
  editor.focus();
  const selection = window.getSelection();
  const range = selection?.rangeCount ? selection.getRangeAt(0) : null;
  if (!selection || !range || !editor.contains(range.commonAncestorContainer)) {
    editor.insertAdjacentHTML("beforeend", html);
    return;
  }

  range.deleteContents();
  const template = document.createElement("template");
  template.innerHTML = html;
  const last = template.content.lastChild;
  range.insertNode(template.content);
  if (last) {
    range.setStartAfter(last);
    range.collapse(true);
    selection.removeAllRanges();
    selection.addRange(range);
  }
}

export function clearFormatting(editor: HTMLElement): boolean {
  const selection = window.getSelection();
  const hasSelection =
    selection &&
    selection.rangeCount > 0 &&
    !selection.isCollapsed &&
    editor.contains(selection.getRangeAt(0).commonAncestorContainer);

  const allStyleTags = Object.values(STYLE_TAGS).flat();

  if (hasSelection && selection) {
    const range = selection.getRangeAt(0);
    const nodes = selectedTextNodes(range, editor);
    if (nodes.length === 0) return false;

    for (const node of nodes) {
      let wrapper = closestTag(node, allStyleTags, editor);
      while (wrapper) {
        liftOut(node, wrapper);
        wrapper = closestTag(node, allStyleTags, editor);
      }
      node.data = unstyleText(node.data);
    }

    const next = document.createRange();
    next.setStartBefore(nodes[0]);
    next.setEndAfter(nodes[nodes.length - 1]);
    selection.removeAllRanges();
    selection.addRange(next);
    editor.normalize();
    return true;
  }

  let changed = false;
  const styledEls = Array.from(editor.querySelectorAll(INLINE_STYLE_SELECTOR));
  for (const el of styledEls) {
    if (!el.parentNode) continue;
    el.replaceWith(...Array.from(el.childNodes));
    changed = true;
  }

  const walker = document.createTreeWalker(editor, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const textNode = walker.currentNode as Text;
    const cleaned = unstyleText(textNode.data);
    if (cleaned !== textNode.data) {
      textNode.data = cleaned;
      changed = true;
    }
  }

  editor.normalize();
  return changed;
}

export function insertChecklistItem(editor: HTMLElement): void {
  editor.focus();
  const selection = window.getSelection();
  const range = selection?.rangeCount ? selection.getRangeAt(0) : null;

  if (selection && range && !selection.isCollapsed && editor.contains(range.commonAncestorContainer)) {
    const text = selection.toString();
    const lines = text.split(/\r?\n/);
    const allChecked = lines.every((l) => !l.trim() || l.trimStart().startsWith("☐ "));
    const updated = lines
      .map((line) => {
        if (!line.trim()) return line;
        return allChecked ? line.replace(/^(\s*)☐\s/, "$1") : `☐ ${line}`;
      })
      .join("\n");

    const html = updated
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\n/g, "<br>");
    insertHtmlAtCursor(editor, html);
    return;
  }

  insertHtmlAtCursor(editor, "☐ ");
}