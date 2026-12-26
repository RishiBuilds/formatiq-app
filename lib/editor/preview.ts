export type PreviewMode = "desktop" | "mobile";

export const PREVIEW_LINE_LIMITS: Record<PreviewMode, number> = {
  mobile: 3,
  desktop: 5,
};

export const PREVIEW_MAX_WIDTH: Record<PreviewMode, string> = {
  mobile: "max-w-[340px]",
  desktop: "max-w-full",
};

export function isOverflowingHeight(
  scrollHeight: number,
  clientHeight: number,
  tolerance = 2,
): boolean {
  return scrollHeight > clientHeight + tolerance;
}

export function isOverflowingUnclamped(
  scrollHeight: number,
  lineHeight: number,
  lineLimit: number,
  tolerance = 4,
): boolean {
  return scrollHeight > lineHeight * lineLimit + tolerance;
}

export function getPreviewLineLimit(mode: PreviewMode): number {
  return PREVIEW_LINE_LIMITS[mode];
}
