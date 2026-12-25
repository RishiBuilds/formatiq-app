"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

const Hero3DScene = dynamic(() => import("./Hero3DScene"), {
  ssr: false,
  loading: () => null,
});

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

function StaticFallbackBlocks() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
    >
      <span className="font-unicode absolute start-6 top-14 flex size-14 -rotate-6 items-center justify-center rounded-[4px] border-[3px] border-border bg-yellow text-2xl font-extrabold text-accent-ink shadow-[4px_4px_0_var(--shadow-color)]">
        𝗕
      </span>
      <span className="font-unicode absolute end-6 top-16 flex size-14 rotate-6 items-center justify-center rounded-[4px] border-[3px] border-border bg-pink text-2xl font-extrabold text-accent-ink shadow-[4px_4px_0_var(--shadow-color)]">
        𝘪
      </span>
      <span className="font-unicode absolute bottom-20 start-8 hidden size-12 rotate-3 items-center justify-center rounded-[4px] border-[3px] border-border bg-green text-xl font-extrabold text-accent-ink shadow-[4px_4px_0_var(--shadow-color)] xl:flex">
        U̲
      </span>
      <span className="font-unicode absolute bottom-24 end-8 hidden size-12 -rotate-6 items-center justify-center rounded-[4px] border-[3px] border-border bg-blue text-xl font-extrabold text-blue-ink shadow-[4px_4px_0_var(--shadow-color)] xl:flex">
        •
      </span>
    </div>
  );
}

export function Hero3DBackdrop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const [canRender3D, setCanRender3D] = useState(false);
  const [isLargeDesktop, setIsLargeDesktop] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mdUp = window.matchMedia("(min-width: 1024px)");
    const xlUp = window.matchMedia("(min-width: 1280px)");

    if (reduced.matches || !mdUp.matches || !hasWebGL()) {
      return;
    }

    let cancelled = false;
    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    const enable = () => {
      if (cancelled) return;
      setIsLargeDesktop(xlUp.matches);
      setCanRender3D(true);
    };

    const ric = window.requestIdleCallback;
    if (typeof ric === "function") {
      idleId = ric(enable, { timeout: 600 });
    } else {
      timerId = setTimeout(enable, 180);
    }

    const onViewportChange = () => {
      setIsLargeDesktop(xlUp.matches);
      if (!mdUp.matches) setCanRender3D(false);
    };
    const onMotionChange = () => {
      if (reduced.matches) setCanRender3D(false);
    };

    mdUp.addEventListener("change", onViewportChange);
    xlUp.addEventListener("change", onViewportChange);
    reduced.addEventListener("change", onMotionChange);

    return () => {
      cancelled = true;
      if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) clearTimeout(timerId);
      mdUp.removeEventListener("change", onViewportChange);
      xlUp.removeEventListener("change", onViewportChange);
      reduced.removeEventListener("change", onMotionChange);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.01 },
    );
    observer.observe(el);

    const onVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const isActive = inView && tabVisible;
  const isDark = resolvedTheme === "dark";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {canRender3D ? (
        <Hero3DScene
          isDark={isDark}
          isActive={isActive}
          isLargeDesktop={isLargeDesktop}
        />
      ) : (
        <StaticFallbackBlocks />
      )}
    </div>
  );
}
