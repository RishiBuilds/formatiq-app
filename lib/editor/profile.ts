export const PROFILE_STORAGE_KEY = "formatiq-preview-profile";
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_PHOTO_DIMENSION = 256;

export type PreviewProfile = {
  name: string;
  headline: string;
  photoUrl: string;
};

export const DEFAULT_PROFILE: PreviewProfile = {
  name: "Rishi Chaurasia",
  headline:
    "Full-Stack Developer | React, Next.js, TypeScript & Node.js | GenAI, LLMs & RAG",
  photoUrl: "/profile.jpg",
};

export type ProfileResult =
  | { ok: true; value: PreviewProfile }
  | { ok: false; error: string };

export type ImageValidationResult =
  | { ok: true }
  | { ok: false; error: string };

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function validateProfileImage(file: {
  type: string;
  size: number;
}): ImageValidationResult {
  if (!file.type.startsWith("image/")) {
    return { ok: false, error: "Please choose an image file (JPG, PNG, or WebP)." };
  }
  if (file.size > MAX_PHOTO_BYTES) {
    return { ok: false, error: "Image must be 5 MB or smaller." };
  }
  return { ok: true };
}

export function readProfile(
  storage: Pick<Storage, "getItem"> | null | undefined,
): ProfileResult {
  if (!storage) {
    return { ok: false, error: "Profile cannot be loaded in this browser." };
  }
  try {
    const raw = storage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return { ok: true, value: { ...DEFAULT_PROFILE } };
    const parsed = JSON.parse(raw) as Partial<PreviewProfile>;
    return {
      ok: true,
      value: {
        name:
          typeof parsed.name === "string" && parsed.name.trim()
            ? parsed.name.trim()
            : DEFAULT_PROFILE.name,
        headline:
          typeof parsed.headline === "string"
            ? parsed.headline.trim()
            : DEFAULT_PROFILE.headline,
        photoUrl:
          typeof parsed.photoUrl === "string" && parsed.photoUrl.trim()
            ? parsed.photoUrl.trim()
            : DEFAULT_PROFILE.photoUrl,
      },
    };
  } catch {
    return { ok: false, error: "Profile cannot be loaded in this browser." };
  }
}

export function writeProfile(
  storage: Pick<Storage, "setItem"> | null | undefined,
  profile: PreviewProfile,
): ProfileResult {
  if (!storage) {
    return { ok: false, error: "Profile cannot be saved in this browser." };
  }
  try {
    const normalized: PreviewProfile = {
      name: profile.name.trim() || DEFAULT_PROFILE.name,
      headline: profile.headline.trim(),
      photoUrl: profile.photoUrl.trim() || DEFAULT_PROFILE.photoUrl,
    };
    storage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(normalized));
    return { ok: true, value: normalized };
  } catch {
    return {
      ok: false,
      error: "Profile cannot be saved. Storage may be blocked or full.",
    };
  }
}

export function resetProfile(
  storage: Pick<Storage, "removeItem"> | null | undefined,
): ProfileResult {
  if (!storage) {
    return { ok: false, error: "Profile cannot be reset in this browser." };
  }
  try {
    storage.removeItem(PROFILE_STORAGE_KEY);
    return { ok: true, value: { ...DEFAULT_PROFILE } };
  } catch {
    return { ok: false, error: "Profile cannot be reset in this browser." };
  }
}

/**
 * Resizes an image File in the browser to a square <= 256x256 JPEG data URL.
 * Nothing is uploaded to any server.
 */
export async function resizeProfileImage(
  file: File,
  maxSize = MAX_PHOTO_DIMENSION,
): Promise<{ ok: true; dataUrl: string } | { ok: false; error: string }> {
  const validation = validateProfileImage(file);
  if (!validation.ok) return validation;

  try {
    const rawDataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("read_failed"));
      reader.readAsDataURL(file);
    });

    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("decode_failed"));
      el.src = rawDataUrl;
    });

    const srcW = img.naturalWidth || img.width;
    const srcH = img.naturalHeight || img.height;
    const crop = Math.min(srcW, srcH);
    const sx = Math.max(0, (srcW - crop) / 2);
    const sy = Math.max(0, (srcH - crop) / 2);
    const target = Math.min(maxSize, crop || maxSize);

    const canvas = document.createElement("canvas");
    canvas.width = target;
    canvas.height = target;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return { ok: false, error: "Could not resize image in this browser." };
    }
    ctx.drawImage(img, sx, sy, crop, crop, 0, 0, target, target);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    return { ok: true, dataUrl };
  } catch {
    return { ok: false, error: "Could not process that image file." };
  }
}
