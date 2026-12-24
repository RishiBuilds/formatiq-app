import { AlertTriangle, Check, Info } from "lucide-react";
import {
  FIRST_LINE_SOFT_LIMIT,
  type PostCheckStatus,
  type PostCheckSummary,
} from "@/lib/editor/post-check";

type PostCheckPanelProps = {
  check: PostCheckSummary;
};

const BAR_COLORS: Record<PostCheckStatus, string> = {
  empty: "bg-muted-foreground/30",
  ok: "bg-green",
  warn: "bg-yellow",
  over: "bg-pink",
};

const STATUS_BADGE: Record<PostCheckStatus, { label: string; className: string }> = {
  empty: {
    label: "Empty",
    className: "bg-secondary text-muted-foreground",
  },
  ok: {
    label: "Under limit",
    className: "bg-green text-accent-ink",
  },
  warn: {
    label: "Near limit",
    className: "bg-yellow text-accent-ink",
  },
  over: {
    label: "Over limit",
    className: "bg-pink text-accent-ink",
  },
};

export function PostCheckPanel({ check }: PostCheckPanelProps) {
  const badge = STATUS_BADGE[check.lengthStatus];

  return (
    <aside
      aria-labelledby="post-check-label"
      className="flex min-w-0 flex-col border-t-[3px] border-border bg-background md:col-span-2 lg:col-span-1 lg:border-s-[3px] lg:border-t-0"
    >
      <div className="flex items-center justify-between gap-2 border-b-[3px] border-border bg-yellow px-4 py-2 text-accent-ink">
        <span
          id="post-check-label"
          className="font-mono text-xs font-bold uppercase tracking-wider"
        >
          Post Check
        </span>
        <span
          className={`rounded-[4px] border-2 border-black px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase leading-none ${badge.className}`}
        >
          {badge.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 bg-card p-4">
        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              Length
            </span>
            <span className="font-mono text-xs font-bold tabular-nums text-foreground">
              {check.charCount} / {check.limit}
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Post character limit usage"
            aria-valuemin={0}
            aria-valuemax={check.limit}
            aria-valuenow={check.charCount}
            className="h-3 w-full overflow-hidden rounded-[2px] border-2 border-border bg-secondary"
          >
            <div
              className={`h-full transition-[width] duration-150 ${BAR_COLORS[check.lengthStatus]}`}
              style={{ width: `${check.percent}%` }}
            />
          </div>
          <p className="font-mono text-[11px] font-semibold tabular-nums text-muted-foreground">
            {check.lengthStatus === "over"
              ? `${Math.abs(check.remaining)} over limit`
              : `${check.remaining} remaining`}
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-2">
          <div className="rounded-[4px] border-2 border-border bg-secondary px-2.5 py-2">
            <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Words
            </dt>
            <dd className="font-display text-lg font-extrabold leading-tight tabular-nums text-foreground">
              {check.wordCount}
            </dd>
          </div>
          <div className="rounded-[4px] border-2 border-border bg-secondary px-2.5 py-2">
            <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Lines
            </dt>
            <dd className="font-display text-lg font-extrabold leading-tight tabular-nums text-foreground">
              {check.lineCount}
            </dd>
          </div>
          <div className="rounded-[4px] border-2 border-border bg-secondary px-2.5 py-2">
            <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Hashtags
            </dt>
            <dd className="font-display text-lg font-extrabold leading-tight tabular-nums text-foreground">
              {check.hashtagCount}
            </dd>
          </div>
          <div className="rounded-[4px] border-2 border-border bg-secondary px-2.5 py-2">
            <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Links
            </dt>
            <dd className="font-display text-lg font-extrabold leading-tight tabular-nums text-foreground">
              {check.linkCount}
            </dd>
          </div>
        </dl>

        <ul className="space-y-2 border-t-2 border-border pt-3 text-xs font-medium leading-snug">
          <li className="flex items-start gap-2 text-foreground">
            {check.firstLineStatus === "warn" ? (
              <AlertTriangle
                className="mt-0.5 size-3.5 shrink-0 text-foreground"
                strokeWidth={2.5}
                aria-hidden="true"
              />
            ) : check.firstLineStatus === "ok" ? (
              <Check
                className="mt-0.5 size-3.5 shrink-0 text-foreground"
                strokeWidth={3}
                aria-hidden="true"
              />
            ) : (
              <Info
                className="mt-0.5 size-3.5 shrink-0 text-muted-foreground"
                strokeWidth={2.5}
                aria-hidden="true"
              />
            )}
            <span>
              {check.firstLineStatus === "empty"
                ? "Opening line length appears here as you type."
                : check.firstLineStatus === "warn"
                  ? `Opening line is ${check.firstLineLength} chars (over ${FIRST_LINE_SOFT_LIMIT}).`
                  : `Opening line is ${check.firstLineLength} chars.`}
            </span>
          </li>

          <li className="flex items-start gap-2 text-foreground">
            {check.hasStyledUnicode ? (
              <AlertTriangle
                className="mt-0.5 size-3.5 shrink-0 text-foreground"
                strokeWidth={2.5}
                aria-hidden="true"
              />
            ) : (
              <Check
                className="mt-0.5 size-3.5 shrink-0 text-foreground"
                strokeWidth={3}
                aria-hidden="true"
              />
            )}
            <span>
              {check.hasStyledUnicode
                ? `${check.styledCount} styled Unicode chars. Screen readers may misread them.`
                : "No styled Unicode characters used."}
            </span>
          </li>

          {check.mentionCount > 0 ? (
            <li className="flex items-start gap-2 text-foreground">
              <Check
                className="mt-0.5 size-3.5 shrink-0 text-foreground"
                strokeWidth={3}
                aria-hidden="true"
              />
              <span>
                {check.mentionCount}{" "}
                {check.mentionCount === 1 ? "mention" : "mentions"} kept unstyled.
              </span>
            </li>
          ) : null}
        </ul>
      </div>
    </aside>
  );
}
