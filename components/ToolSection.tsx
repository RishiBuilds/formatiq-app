"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ClipboardEvent,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import {
  AlertTriangle,
  Bold,
  Check,
  Copy,
  Italic,
  List,
  ListChecks,
  ListOrdered,
  Redo2,
  RemoveFormatting,
  Strikethrough,
  Trash2,
  Underline,
  Undo2,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { convertPaste, convertPlainPaste } from "@/lib/convert";
import {
  clearDraft,
  countUtf16,
  LINKEDIN_POST_LIMIT,
  readDraft,
  writeDraft,
} from "@/lib/editor/draft";
import {
  clearFormatting,
  insertChecklistItem,
  insertHtmlAtCursor,
  toggleInlineStyle,
  toggleList,
} from "@/lib/editor/format";
import {
  createHistory,
  pushHistory,
  redoHistory,
  undoHistory,
  type HistoryState,
} from "@/lib/editor/history";
import { markdownToHtml } from "@/lib/editor/markdown-html";
import { restoreCaretOffset, saveCaretOffset } from "@/lib/editor/caret";
import { sanitizeHtml } from "@/lib/editor/sanitize";
import { analyzePost } from "@/lib/editor/post-check";
import { EmojiPicker } from "@/components/EmojiPicker";
import { PostCheckPanel } from "@/components/PostCheckPanel";
import { PostPreviewPane } from "@/components/PostPreviewPane";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

type InlineStyleKey = "bold" | "italic" | "underline" | "strike";
type StatusState = { text: string; tone: "success" | "error" } | null;
type DraftSnapshot = { html: string; error: string };

const SERVER_DRAFT: DraftSnapshot = { html: "", error: "" };
let clientDraft: DraftSnapshot = SERVER_DRAFT;

const STYLE_ACTIONS: { key: InlineStyleKey; label: string; shortcut: string; Icon: LucideIcon }[] = [
  { key: "bold", label: "Bold", shortcut: "Ctrl/Cmd+B", Icon: Bold },
  { key: "italic", label: "Italic", shortcut: "Ctrl/Cmd+I", Icon: Italic },
  { key: "underline", label: "Underline", shortcut: "Ctrl/Cmd+U", Icon: Underline },
  { key: "strike", label: "Strikethrough", shortcut: "Ctrl/Cmd+Shift+X", Icon: Strikethrough },
];

const LIST_ACTIONS: { ordered: boolean; label: string; Icon: LucideIcon }[] = [
  { ordered: false, label: "Bullet list", Icon: List },
  { ordered: true, label: "Numbered list", Icon: ListOrdered },
];

function getStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function readDraftSnapshot(): DraftSnapshot {
  const result = readDraft(getStorage());
  const next = result.ok
    ? { html: result.value ? sanitizeHtml(result.value) : "", error: "" }
    : { html: "", error: result.error };

  if (next.html !== clientDraft.html || next.error !== clientDraft.error) {
    clientDraft = next;
  }
  return clientDraft;
}

const subscribeToDraft = () => () => {};

function keepSelection(event: MouseEvent<HTMLButtonElement>) {
  event.preventDefault();
}

export default function ToolSection() {
  const editorRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const draft = useSyncExternalStore(
    subscribeToDraft,
    readDraftSnapshot,
    () => SERVER_DRAFT,
  );

  const [history, setHistory] = useState<HistoryState | null>(null);
  const [status, setStatus] = useState<StatusState>(null);
  const [copiedKind, setCopiedKind] = useState<"styled" | "plain" | null>(null);

  const activeHistory = history ?? createHistory(draft.html);
  const editorHtml = activeHistory.present;
  const styledOutput = useMemo(() => convertPaste({ html: editorHtml }), [editorHtml]);
  const plainOutput = useMemo(() => convertPlainPaste({ html: editorHtml }), [editorHtml]);
  const postCheck = useMemo(
    () => analyzePost(styledOutput, plainOutput),
    [styledOutput, plainOutput],
  );

  const count = countUtf16(styledOutput);
  const overLimit = count > LINKEDIN_POST_LIMIT;
  const canUndo = activeHistory.past.length > 0;
  const canRedo = activeHistory.future.length > 0;
  const hasContent = Boolean(styledOutput || plainOutput);

  const activeStatus: StatusState =
    status ?? (draft.error ? { text: draft.error, tone: "error" } : null);

  useEffect(() => {
    if (history !== null || !editorRef.current) return;
    editorRef.current.innerHTML = draft.html;
  }, [draft.html, history]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  function persist(html: string) {
    const result = writeDraft(getStorage(), html);
    if (!result.ok) {
      setStatus({ text: result.error, tone: "error" });
    }
  }

  function syncFromEditor() {
    const el = editorRef.current;
    if (!el) return;
    const html = sanitizeHtml(el.innerHTML);
    if (el.innerHTML !== html) {
      const caret = saveCaretOffset(el);
      el.innerHTML = html;
      if (caret !== null) {
        restoreCaretOffset(el, caret);
      }
    }
    setHistory((current) => pushHistory(current ?? createHistory(draft.html), html));
    persist(html);
  }

  function applyHistory(next: HistoryState) {
    if (editorRef.current) {
      editorRef.current.innerHTML = next.present;
    }
    setHistory(next);
    persist(next.present);
  }

  function handlePaste(event: ClipboardEvent<HTMLDivElement>) {
    event.preventDefault();
    const html = event.clipboardData.getData("text/html");
    const text = event.clipboardData.getData("text/plain");
    const clean = html.trim() ? sanitizeHtml(html) : sanitizeHtml(markdownToHtml(text));
    if (editorRef.current) {
      insertHtmlAtCursor(editorRef.current, clean);
      syncFromEditor();
    }
  }

  function handleToggle(style: InlineStyleKey) {
    if (!editorRef.current) return;
    toggleInlineStyle(editorRef.current, style);
    syncFromEditor();
  }

  function handleList(ordered: boolean) {
    if (!editorRef.current) return;
    toggleList(editorRef.current, ordered);
    syncFromEditor();
  }

  function handleChecklist() {
    if (!editorRef.current) return;
    insertChecklistItem(editorRef.current);
    syncFromEditor();
  }

  function handleEmoji(emoji: string) {
    if (!editorRef.current) return;
    insertHtmlAtCursor(editorRef.current, emoji);
    syncFromEditor();
  }

  function handleClearFormatting() {
    if (!editorRef.current) return;
    const changed = clearFormatting(editorRef.current);
    if (changed) {
      syncFromEditor();
      setStatus({ text: "Formatting cleared.", tone: "success" });
    } else {
      setStatus({ text: "No formatting to clear.", tone: "success" });
    }
  }

  async function copyText(value: string, label: string, kind: "styled" | "plain") {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("blocked");
      }
      await navigator.clipboard.writeText(value);
      setStatus({ text: `${label} copied.`, tone: "success" });
      setCopiedKind(kind);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedKind(null), 2000);
      toast.success(`${label} copied.`);
    } catch {
      const text = "Clipboard is blocked. Select the preview text and copy it manually.";
      setCopiedKind(null);
      setStatus({ text, tone: "error" });
      toast.error(text);
    }
  }

  function handleClear() {
    if (editorRef.current) {
      editorRef.current.innerHTML = "";
    }
    setHistory(createHistory(""));
    setCopiedKind(null);
    const result = clearDraft(getStorage());
    if (result.ok) {
      setStatus({ text: "Draft cleared.", tone: "success" });
      toast.success("Draft cleared.");
    } else {
      setStatus({ text: result.error, tone: "error" });
      toast.error(result.error);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const key = event.key.toLowerCase();
    const mod = event.metaKey || event.ctrlKey;
    if (!mod) return;

    if (key === "z") {
      event.preventDefault();
      applyHistory(event.shiftKey ? redoHistory(activeHistory) : undoHistory(activeHistory));
    } else if (key === "y") {
      event.preventDefault();
      applyHistory(redoHistory(activeHistory));
    } else if (key === "b") {
      event.preventDefault();
      handleToggle("bold");
    } else if (key === "i") {
      event.preventDefault();
      handleToggle("italic");
    } else if (key === "u") {
      event.preventDefault();
      handleToggle("underline");
    } else if (event.shiftKey && key === "x") {
      event.preventDefault();
      handleToggle("strike");
    }
  }

  return (
    <section
      id="tool-section"
      className="border-b-[3px] border-border bg-secondary py-10 lg:py-14"
    >
      <div className="section-container flex flex-col gap-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-1.5">
            <p className="font-mono text-xs font-bold text-muted-foreground">
              The workbench
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-[1.1] tracking-tight text-foreground">
              Format &amp; convert
            </h2>
            <p className="max-w-[58ch] font-sans text-base text-muted-foreground">
              Paste a formatted post, edit it, then copy the converted text.
              Conversion stays in this browser.
            </p>
          </div>

          <p className="inline-flex max-w-md items-start gap-2 rounded-[4px] border-[3px] border-border bg-card px-3.5 py-2.5 font-sans text-xs font-medium leading-relaxed text-foreground shadow-[3px_3px_0_var(--shadow-color)]">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
            <span>
              Styled Unicode can affect screen readers and search. Use it only
              when you want the visual formatting.
            </span>
          </p>
        </div>

        <div className="brutal-card overflow-hidden bg-background">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="flex min-w-0 flex-col border-b-[3px] border-border lg:border-b-0 lg:border-e-[3px]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-border bg-secondary p-2.5 sm:px-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <div className="flex items-center gap-1" role="group" aria-label="Text styles">
                    {STYLE_ACTIONS.map(({ key, label, shortcut, Icon }) => (
                      <Button
                        key={key}
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label={label}
                        title={`${label} (${shortcut})`}
                        onMouseDown={keepSelection}
                        onClick={() => handleToggle(key)}
                      >
                        <Icon strokeWidth={2} aria-hidden="true" />
                      </Button>
                    ))}
                  </div>

                  <span className="hidden h-6 w-[2px] bg-border sm:inline-block" aria-hidden="true" />

                  <div className="flex items-center gap-1" role="group" aria-label="Insert">
                    <EmojiPicker onSelect={handleEmoji} />
                  </div>

                  <span className="hidden h-6 w-[2px] bg-border sm:inline-block" aria-hidden="true" />

                  <div className="flex items-center gap-1" role="group" aria-label="History and formatting">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label="Undo"
                      title="Undo (Ctrl/Cmd+Z)"
                      disabled={!canUndo}
                      onClick={() => applyHistory(undoHistory(activeHistory))}
                    >
                      <Undo2 strokeWidth={2} aria-hidden="true" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label="Redo"
                      title="Redo (Ctrl/Cmd+Y)"
                      disabled={!canRedo}
                      onClick={() => applyHistory(redoHistory(activeHistory))}
                    >
                      <Redo2 strokeWidth={2} aria-hidden="true" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label="Clear formatting"
                      title="Clear formatting"
                      disabled={!hasContent}
                      onMouseDown={keepSelection}
                      onClick={handleClearFormatting}
                    >
                      <RemoveFormatting strokeWidth={2} aria-hidden="true" />
                    </Button>
                  </div>

                  <span className="hidden h-6 w-[2px] bg-border sm:inline-block" aria-hidden="true" />

                  <div className="flex items-center gap-1" role="group" aria-label="Lists">
                    {LIST_ACTIONS.map(({ ordered, label, Icon }) => (
                      <Button
                        key={label}
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label={label}
                        title={label}
                        onMouseDown={keepSelection}
                        onClick={() => handleList(ordered)}
                      >
                        <Icon strokeWidth={2} aria-hidden="true" />
                      </Button>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label="Checklist"
                      title="Checklist"
                      onMouseDown={keepSelection}
                      onClick={handleChecklist}
                    >
                      <ListChecks strokeWidth={2} aria-hidden="true" />
                    </Button>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  disabled={!hasContent && !editorHtml}
                  onClick={handleClear}
                >
                  <Trash2 strokeWidth={2} aria-hidden="true" />
                  Clear
                </Button>
              </div>

              <Label htmlFor="editor" className="sr-only">
                Post editor
              </Label>
              <div
                id="editor"
                ref={editorRef}
                role="textbox"
                aria-multiline="true"
                aria-label="Post editor"
                contentEditable
                tabIndex={0}
                suppressContentEditableWarning
                onInput={syncFromEditor}
                onPaste={handlePaste}
                onKeyDown={handleKeyDown}
                className="min-h-64 flex-1 bg-card p-4 font-sans text-base leading-relaxed text-foreground outline-none focus-visible:outline-[3px] focus-visible:outline-offset-[-3px] focus-visible:outline-ring sm:min-h-80 sm:p-5"
              />

              <div className="flex flex-col gap-2.5 border-t-[3px] border-border bg-card p-3 sm:flex-row sm:items-center sm:justify-between">
                <p
                  className={`inline-flex items-start gap-2 rounded-[4px] border-2 border-border px-2.5 py-1.5 font-mono text-xs font-bold tabular-nums leading-snug ${
                    overLimit ? "bg-pink text-accent-ink" : "bg-secondary text-foreground"
                  }`}
                  role="status"
                >
                  {overLimit ? (
                    <AlertTriangle className="mt-0.5 size-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  ) : null}
                  <span>
                    {count} / {LINKEDIN_POST_LIMIT}
                    {overLimit ? " — over limit" : ""}
                  </span>
                </p>

                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant={copiedKind === "styled" ? "success" : "default"}
                    size="default"
                    disabled={!styledOutput}
                    onClick={() => copyText(styledOutput, "Styled text", "styled")}
                    className="min-w-[8.75rem]"
                  >
                    <span
                      key={copiedKind === "styled" ? "copied" : "copy"}
                      className="inline-flex items-center gap-2 motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-150"
                    >
                      {copiedKind === "styled" ? (
                        <Check strokeWidth={2.5} aria-hidden="true" />
                      ) : (
                        <Copy strokeWidth={2} aria-hidden="true" />
                      )}
                      {copiedKind === "styled" ? "Copied styled" : "Copy styled"}
                    </span>
                  </Button>
                  <Button
                    type="button"
                    variant={copiedKind === "plain" ? "success" : "outline"}
                    size="default"
                    disabled={!plainOutput}
                    onClick={() => copyText(plainOutput, "Plain text", "plain")}
                    className="min-w-[8.25rem]"
                  >
                    <span
                      key={copiedKind === "plain" ? "copied" : "copy"}
                      className="inline-flex items-center gap-2 motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-150"
                    >
                      {copiedKind === "plain" ? (
                        <Check strokeWidth={2.5} aria-hidden="true" />
                      ) : (
                        <Copy strokeWidth={2} aria-hidden="true" />
                      )}
                      {copiedKind === "plain" ? "Copied plain" : "Copy plain"}
                    </span>
                  </Button>
                </div>
              </div>
            </div>

            <PostPreviewPane styledOutput={styledOutput} />
          </div>

          <PostCheckPanel check={postCheck} />
        </div>

        <p
          role="status"
          aria-live="polite"
          className={`min-h-6 font-mono text-xs font-bold ${
            !activeStatus
              ? "text-transparent"
              : activeStatus.tone === "error"
                ? "inline-flex w-fit items-center gap-2 rounded-[4px] border-[3px] border-border bg-pink px-3 py-1.5 text-accent-ink shadow-[3px_3px_0_var(--shadow-color)]"
                : "inline-flex w-fit items-center gap-2 rounded-[4px] border-[3px] border-border bg-green px-3 py-1.5 text-accent-ink shadow-[3px_3px_0_var(--shadow-color)]"
          }`}
        >
          {activeStatus ? (
            activeStatus.tone === "error" ? (
              <AlertTriangle className="size-3.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
            ) : (
              <Check className="size-3.5 shrink-0" strokeWidth={3} aria-hidden="true" />
            )
          ) : null}
          {activeStatus?.text ?? "\u00A0"}
        </p>
      </div>
    </section>
  );
}