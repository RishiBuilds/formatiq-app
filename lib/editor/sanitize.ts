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

const BLOCK_TAGS = new Set([
  "p", "div", "ul", "ol", "li",
  "h1", "h2", "h3", "h4", "h5", "h6",
  "blockquote", "pre", "table", "thead", "tbody", "tfoot", "tr", "th", "td",
]);

const SAFE_HREF = /^(https?:|mailto:)/i;

type InheritedStyle = {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  strike: boolean;
};

const NO_STYLE: InheritedStyle = {
  bold: false,
  italic: false,
  underline: false,
  strike: false,
};

function computeNextStyle(
  tag: string,
  element: Element,
  inherited: InheritedStyle,
): InheritedStyle {
  const next = { ...inherited };

  if (tag === "strong" || tag === "b") next.bold = true;
  if (tag === "em" || tag === "i") next.italic = true;
  if (tag === "u") next.underline = true;
  if (tag === "s" || tag === "strike" || tag === "del") next.strike = true;

  const css = element.getAttribute("style") ?? "";
  if (css) {
    if (/font-weight\s*:\s*(bold|[6-9]00)/i.test(css)) next.bold = true;
    else if (/font-weight\s*:\s*(normal|[1-4]00)/i.test(css)) next.bold = false;

    if (/font-style\s*:\s*italic/i.test(css)) next.italic = true;
    else if (/font-style\s*:\s*normal/i.test(css)) next.italic = false;

    if (/text-decoration[^;]*underline/i.test(css)) next.underline = true;
    if (/text-decoration[^;]*line-through/i.test(css)) next.strike = true;
    if (/text-decoration[^;]*none/i.test(css)) {
      next.underline = false;
      next.strike = false;
    }
  }

  return next;
}

function wrapText(
  text: string,
  style: InheritedStyle,
  document: Document,
): Node {
  let node: Node = document.createTextNode(text);
  if (style.strike) {
    const s = document.createElement("s");
    s.appendChild(node);
    node = s;
  }
  if (style.underline) {
    const u = document.createElement("u");
    u.appendChild(node);
    node = u;
  }
  if (style.italic) {
    const em = document.createElement("em");
    em.appendChild(node);
    node = em;
  }
  if (style.bold) {
    const strong = document.createElement("strong");
    strong.appendChild(node);
    node = strong;
  }
  return node;
}

function appendAdjacentMerged(target: Node, child: Node) {
  if (
    child.nodeType === Node.ELEMENT_NODE &&
    target.lastChild &&
    target.lastChild.nodeType === Node.ELEMENT_NODE
  ) {
    const prev = target.lastChild as Element;
    const curr = child as Element;
    const tag = curr.tagName.toLowerCase();
    if (
      prev.tagName.toLowerCase() === tag &&
      (tag === "strong" || tag === "em" || tag === "u" || tag === "s") &&
      prev.attributes.length === 0 &&
      curr.attributes.length === 0
    ) {
      while (curr.firstChild) prev.appendChild(curr.firstChild);
      return;
    }
  }
  target.appendChild(child);
}

function appendClean(
  source: Node,
  target: Node,
  document: Document,
  inherited: InheritedStyle,
) {
  for (const child of Array.from(source.childNodes)) {
    const clean = sanitizeNode(child, document, inherited);
    if (!clean) continue;
    if (clean.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
      for (const fragChild of Array.from(clean.childNodes)) {
        appendAdjacentMerged(target, fragChild);
      }
    } else {
      appendAdjacentMerged(target, clean);
    }
  }
}

function sanitizeNode(
  node: Node,
  document: Document,
  inherited: InheritedStyle,
): Node | null {
  if (node.nodeType === Node.TEXT_NODE) {
    const text = node.textContent ?? "";
    if (!text) return null;
    return wrapText(text, inherited, document);
  }

  if (node.nodeType !== Node.ELEMENT_NODE) return null;

  const element = node as Element;
  const tag = element.tagName.toLowerCase();
  if (SKIP_TAGS.has(tag)) return null;

  const nextStyle = computeNextStyle(tag, element, inherited);

  if (
    tag === "strong" ||
    tag === "b" ||
    tag === "em" ||
    tag === "i" ||
    tag === "u" ||
    tag === "s" ||
    tag === "strike" ||
    tag === "del" ||
    tag === "span"
  ) {
    const frag = document.createDocumentFragment();
    appendClean(element, frag, document, nextStyle);
    return frag;
  }

  if (ALLOWED_TAGS.has(tag)) {
    const clean = document.createElement(tag);
    if (tag === "a") {
      const href = element.getAttribute("href")?.trim() ?? "";
      if (SAFE_HREF.test(href)) clean.setAttribute("href", href);
    }
    const childInherited = BLOCK_TAGS.has(tag) ? nextStyle : nextStyle;
    appendClean(element, clean, document, childInherited);
    return clean;
  }

  const frag = document.createDocumentFragment();
  appendClean(element, frag, document, nextStyle);
  return frag;
}

export function sanitizeHtml(html: string): string {
  const parsed = new DOMParser().parseFromString(html, "text/html");
  const container = parsed.createElement("div");
  appendClean(parsed.body, container, parsed, NO_STYLE);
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
