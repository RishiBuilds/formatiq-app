"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type FormEvent,
} from "react";
import {
  Globe,
  MessageSquare,
  Monitor,
  Pencil,
  Repeat2,
  RotateCcw,
  Send,
  Smartphone,
  ThumbsUp,
  X,
} from "lucide-react";
import {
  getPreviewLineLimit,
  isOverflowingHeight,
  isOverflowingUnclamped,
  PREVIEW_MAX_WIDTH,
  type PreviewMode,
} from "@/lib/editor/preview";
import {
  DEFAULT_PROFILE,
  getInitials,
  readProfile,
  resetProfile,
  resizeProfileImage,
  writeProfile,
  type PreviewProfile,
} from "@/lib/editor/profile";
import { SOLUTION_SAMPLE_OUTPUT } from "@/lib/solution-sample";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

type PostPreviewPaneProps = {
  styledOutput: string;
};

const SERVER_PROFILE: PreviewProfile = DEFAULT_PROFILE;
let cachedProfile: PreviewProfile = SERVER_PROFILE;

function getStorage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

function readProfileSnapshot(): PreviewProfile {
  const result = readProfile(getStorage());
  const next = result.ok ? result.value : DEFAULT_PROFILE;
  if (
    next.name !== cachedProfile.name ||
    next.headline !== cachedProfile.headline ||
    next.photoUrl !== cachedProfile.photoUrl
  ) {
    cachedProfile = next;
  }
  return cachedProfile;
}

const subscribeNoop = () => () => {};

export function PostPreviewPane({ styledOutput }: PostPreviewPaneProps) {
  const storedProfile = useSyncExternalStore(
    subscribeNoop,
    readProfileSnapshot,
    () => SERVER_PROFILE,
  );

  const [profileOverride, setProfileOverride] = useState<PreviewProfile | null>(null);
  const profile = profileOverride ?? storedProfile;

  const [mode, setMode] = useState<PreviewMode>("desktop");
  const [expanded, setExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [editing, setEditing] = useState(false);

  const [draftName, setDraftName] = useState(profile.name);
  const [draftHeadline, setDraftHeadline] = useState(profile.headline);
  const [draftPhoto, setDraftPhoto] = useState(profile.photoUrl);
  const [profileMsg, setProfileMsg] = useState<{ text: string; isError: boolean } | null>(
    null,
  );
  const [resizing, setResizing] = useState(false);

  const bodyRef = useRef<HTMLDivElement>(null);
  const lineLimit = getPreviewLineLimit(mode);
  const hasOutput = Boolean(styledOutput);
  const displayText = hasOutput ? styledOutput : SOLUTION_SAMPLE_OUTPUT;

  useEffect(() => {
    const el = bodyRef.current;
    if (!el || !displayText) {
      return;
    }

    const measure = () => {
      const node = bodyRef.current;
      if (!node) return;
      if (expanded) {
        const lineHeight = parseFloat(window.getComputedStyle(node).lineHeight) || 22;
        setIsOverflowing(isOverflowingUnclamped(node.scrollHeight, lineHeight, lineLimit));
      } else {
        setIsOverflowing(isOverflowingHeight(node.scrollHeight, node.clientHeight));
      }
    };

    const rafId = window.requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(el);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [displayText, mode, expanded, lineLimit]);

  const openEditor = () => {
    setDraftName(profile.name);
    setDraftHeadline(profile.headline);
    setDraftPhoto(profile.photoUrl);
    setProfileMsg(null);
    setEditing((prev) => !prev);
  };

  const handlePhotoChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setResizing(true);
    setProfileMsg(null);

    const result = await resizeProfileImage(file);
    setResizing(false);

    if (!result.ok) {
      setProfileMsg({ text: result.error, isError: true });
      return;
    }
    setDraftPhoto(result.dataUrl);
    setProfileMsg({ text: "Photo resized to 256px. Click Save to apply.", isError: false });
  };

  const handleSave = (event: FormEvent) => {
    event.preventDefault();
    const next: PreviewProfile = {
      name: draftName.trim() || DEFAULT_PROFILE.name,
      headline: draftHeadline.trim(),
      photoUrl: draftPhoto.trim() || DEFAULT_PROFILE.photoUrl,
    };
    const result = writeProfile(getStorage(), next);
    setImgFailed(false);
    setProfileOverride(next);
    if (result.ok) {
      setProfileMsg({ text: "Profile saved in this browser.", isError: false });
      setEditing(false);
    } else {
      setProfileMsg({ text: result.error, isError: true });
    }
  };

  const handleReset = () => {
    const result = resetProfile(getStorage());
    setImgFailed(false);
    setProfileOverride({ ...DEFAULT_PROFILE });
    setDraftName(DEFAULT_PROFILE.name);
    setDraftHeadline(DEFAULT_PROFILE.headline);
    setDraftPhoto(DEFAULT_PROFILE.photoUrl);
    if (result.ok) {
      setProfileMsg({ text: "Reset to default profile.", isError: false });
    } else {
      setProfileMsg({ text: result.error, isError: true });
    }
  };

  const initials = getInitials(profile.name);
  const showMoreButton = Boolean(displayText) && isOverflowing;

  return (
    <div className="flex min-w-0 flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-border bg-secondary px-3 py-2 text-foreground sm:px-4">
        <span
          id="preview-label"
          className="font-mono text-xs font-bold text-foreground"
        >
          Post preview
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          <div
            role="group"
            aria-label="Preview width"
            className="inline-flex rounded-[4px] border-2 border-border bg-card p-0.5"
          >
            <button
              type="button"
              aria-pressed={mode === "mobile"}
              aria-label="Mobile preview"
              title="Mobile preview"
              onClick={() => {
                setMode("mobile");
                setExpanded(false);
              }}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-[2px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring ${
                mode === "mobile"
                  ? "bg-yellow text-accent-ink"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Smartphone className="size-3.5" strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-pressed={mode === "desktop"}
              aria-label="Desktop preview"
              title="Desktop preview"
              onClick={() => {
                setMode("desktop");
                setExpanded(false);
              }}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-[2px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring ${
                mode === "desktop"
                  ? "bg-yellow text-accent-ink"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Monitor className="size-3.5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            aria-expanded={editing}
            aria-controls="edit-profile-panel"
            onClick={openEditor}
            className="inline-flex min-h-8 items-center gap-1.5 rounded-[4px] border-2 border-border bg-card px-2.5 text-xs font-bold text-foreground transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
          >
            {editing ? (
              <X className="size-3.5" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Pencil className="size-3.5" strokeWidth={2} aria-hidden="true" />
            )}
            Edit profile
          </button>
        </div>
      </div>

      {editing ? (
        <form
          id="edit-profile-panel"
          onSubmit={handleSave}
          className="space-y-3 border-b-[3px] border-border bg-background p-4"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <Label htmlFor="profile-name" className="font-mono text-xs font-bold">
                Name
              </Label>
              <input
                id="profile-name"
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                maxLength={80}
                className="h-9 w-full rounded-[4px] border-2 border-border bg-card px-2.5 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="profile-photo" className="font-mono text-xs font-bold">
                Photo (max 5 MB, resized to 256px)
              </Label>
              <input
                id="profile-photo"
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="h-9 w-full rounded-[4px] border-2 border-border bg-card px-2 py-1 text-xs text-foreground file:me-2 file:rounded-[2px] file:border-0 file:bg-secondary file:px-2 file:py-0.5 file:text-xs file:font-semibold file:text-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="profile-headline" className="font-mono text-xs font-bold">
              Headline
            </Label>
            <input
              id="profile-headline"
              type="text"
              value={draftHeadline}
              onChange={(e) => setDraftHeadline(e.target.value)}
              maxLength={220}
              className="h-9 w-full rounded-[4px] border-2 border-border bg-card px-2.5 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              <Button type="submit" size="sm" disabled={resizing}>
                {resizing ? "Resizing…" : "Save profile"}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleReset}
              >
                <RotateCcw className="size-3.5" strokeWidth={2} aria-hidden="true" />
                Reset
              </Button>
            </div>
            <p
              role="status"
              className={`text-xs font-semibold ${
                profileMsg?.isError ? "text-destructive-foreground bg-pink px-2 py-0.5 rounded-[4px] border border-border" : "text-muted-foreground"
              }`}
            >
              {profileMsg?.text ?? "Saved locally in localStorage only."}
            </p>
          </div>
        </form>
      ) : null}

      <div className="flex flex-1 flex-col items-center justify-start bg-secondary/50 p-3 sm:p-5">
        <article
          key={mode}
          id="preview"
          role="region"
          aria-labelledby="preview-label"
          className={`w-full overflow-hidden rounded-[8px] border border-border/20 bg-card text-card-foreground shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:duration-150 ${PREVIEW_MAX_WIDTH[mode]}`}
        >
          <div className="flex items-start gap-2.5 p-3.5 pb-2">
            {!imgFailed && profile.photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.photoUrl}
                alt={`${profile.name} avatar`}
                onError={() => setImgFailed(true)}
                className="size-12 shrink-0 rounded-full border border-border/15 bg-secondary object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border/20 bg-secondary font-display text-base font-bold text-foreground"
              >
                {initials}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <p className="truncate font-sans text-sm font-semibold leading-tight text-foreground">
                {profile.name}
              </p>
              {profile.headline ? (
                <p className="mt-0.5 line-clamp-1 text-xs leading-snug text-muted-foreground">
                  {profile.headline}
                </p>
              ) : null}
              <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                <span>Now</span>
                <span aria-hidden="true">·</span>
                <Globe className="size-3 shrink-0" strokeWidth={2} aria-hidden="true" />
              </p>
            </div>
          </div>

          <div className="px-3.5 pb-3 pt-1">
            <div
              key={expanded ? "expanded" : "clamped"}
              ref={bodyRef}
              style={
                expanded
                  ? undefined
                  : {
                      display: "-webkit-box",
                      WebkitLineClamp: lineLimit,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }
              }
              className="whitespace-pre-wrap break-words font-unicode text-sm leading-relaxed text-foreground motion-safe:animate-in motion-safe:fade-in motion-safe:duration-150"
            >
              {displayText}
            </div>
            {showMoreButton ? (
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setExpanded((prev) => !prev)}
                className="mt-1 rounded-[2px] text-xs font-semibold text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {expanded ? "Show less" : "...more"}
              </button>
            ) : null}
          </div>

          <div
            aria-hidden="true"
            className="grid grid-cols-4 border-t border-border/15 px-1 py-2 text-muted-foreground"
          >
            <span className="flex items-center justify-center gap-1 text-xs font-semibold">
              <ThumbsUp className="size-4 shrink-0" strokeWidth={1.75} />
              <span className="hidden sm:inline">Like</span>
            </span>
            <span className="flex items-center justify-center gap-1 text-xs font-semibold">
              <MessageSquare className="size-4 shrink-0" strokeWidth={1.75} />
              <span className="hidden sm:inline">Comment</span>
            </span>
            <span className="flex items-center justify-center gap-1 text-xs font-semibold">
              <Repeat2 className="size-4 shrink-0" strokeWidth={1.75} />
              <span className="hidden sm:inline">Repost</span>
            </span>
            <span className="flex items-center justify-center gap-1 text-xs font-semibold">
              <Send className="size-4 shrink-0" strokeWidth={1.75} />
              <span className="hidden sm:inline">Send</span>
            </span>
          </div>
        </article>
      </div>
    </div>
  );
}
