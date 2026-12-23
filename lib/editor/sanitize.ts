const ALLOWED_TAGS = new Set([
  "p", "br", "div", "span",
  "strong", "b", "em", "i", "u", "s", "strike", "del",
  "ul", "ol", "li",
  "h1", "h2", "h3", "h4", "h5", "h6",
  "a", "blockquote", "pre", "code",
  "table", "thead", "tbody", "tfoot", "tr", "th", "td",
]);

const SKIP_TAGS = new Set([
  "script", "style", "noscript", "template", "iframe", "object",
  "embed", "link", "meta", "head", "svg", "math",
]);

const SAFE_HREF = /^(https?:|mailto:)/i;

function appendClean(source: Node, target: Node, document: Document) {
  for (const child of Array.from(source.childNodes)) {
    const clean = sanitizeNode(child, document);
    if (clean) target.appendChild(clean);
  }
}

function sanitizeNode(node: Node, document: Document): Node | null {
  if (node.nodeType === Node.TEXT_NODE) {
    return document.createTextNode(node.textContent ?? "");
  }

  if (node.nodeType !== Node.ELEMENT_NODE) return null;

  const element = node as Element;
  const tag = element.tagName.toLowerCase();
  if (SKIP_TAGS.has(tag)) return null;

  const clean = ALLOWED_TAGS.has(tag)
    ? document.createElement(tag)
    : document.createDocumentFragment();

  if (tag === "a") {
    const href = element.getAttribute("href")?.trim() ?? "";
    if (SAFE_HREF.test(href)) (clean as HTMLElement).setAttribute("href", href);
  }

  appendClean(element, clean, document);
  return clean;
}

export function sanitizeHtml(html: string): string {
  const parsed = new DOMParser().parseFromString(html, "text/html");
  const container = parsed.createElement("div");
  appendClean(parsed.body, container, parsed);
  return container.innerHTML;
}

export function plainTextToHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/\r?\n/g, "<br>");
}