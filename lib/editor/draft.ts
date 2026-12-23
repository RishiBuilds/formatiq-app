export const DRAFT_KEY = "formatiq-draft";
export const LINKEDIN_POST_LIMIT = 3000;

export type DraftResult =
  | { ok: true; value: string | null }
  | { ok: false; error: string };

function withStorage<S>(
  storage: S | null | undefined,
  action: "loaded" | "saved" | "cleared",
  run: (storage: S) => string | null,
): DraftResult {
  const failure: DraftResult = {
    ok: false,
    error: `Drafts cannot be ${action} in this browser.`,
  };

  if (!storage) return failure;

  try {
    return { ok: true, value: run(storage) };
  } catch {
    return failure;
  }
}

export function getDraftStorage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

export function readDraft(
  storage: Pick<Storage, "getItem"> | null | undefined,
): DraftResult {
  return withStorage(storage, "loaded", (s) => s.getItem(DRAFT_KEY));
}

export function writeDraft(
  storage: Pick<Storage, "setItem"> | null | undefined,
  html: string,
): DraftResult {
  return withStorage(storage, "saved", (s) => {
    s.setItem(DRAFT_KEY, html);
    return html;
  });
}

export function clearDraft(
  storage: Pick<Storage, "removeItem"> | null | undefined,
): DraftResult {
  return withStorage(storage, "cleared", (s) => {
    s.removeItem(DRAFT_KEY);
    return null;
  });
}

export function countUtf16(text: string): number {
  return text.length;
}