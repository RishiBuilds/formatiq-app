"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { scrollToTool } from "@/components/PasteCTABtn";

const GITHUB_URL = "https://github.com/RishiBuilds/formatiq-app";

function GithubMark({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

const NAV_LINKS = [
  { id: "how-it-works", label: "How it works" },
  { id: "features", label: "Features" },
  { id: "faq", label: "FAQ" },
];

const box =
  "rounded-[4px] border-[3px] border-border focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-current";
const raised = `brutal-press-sm ${box} shadow-[4px_4px_0_var(--shadow-color)]`;
const iconButton = `${raised} inline-flex size-10 shrink-0 items-center justify-center bg-card text-foreground hover:bg-secondary`;
const cta = `${raised} inline-flex min-h-10 items-center justify-center whitespace-nowrap bg-yellow px-4 text-sm font-bold text-accent-ink`;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          setActive((current) =>
            isIntersecting ? target.id : current === target.id ? "" : current,
          );
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const { id } of NAV_LINKS) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    const close = () => setMenuOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      toggleRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) close();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", close);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

  const paste = () => {
    setMenuOpen(false);
    scrollToTool();
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-30 border-b-[3px] border-border bg-background">
      <a
        href="#main"
        className={`${box} absolute start-4 top-3 z-40 -translate-y-20 bg-yellow px-3 py-2 text-sm font-bold text-accent-ink focus:translate-y-0`}
      >
        Skip to content
      </a>

      <div className="section-container flex h-16 items-center justify-between gap-3">
        <Link href="/" className={`${raised} inline-flex items-center gap-2 bg-yellow px-3 py-1.5 font-display text-lg font-extrabold leading-none text-accent-ink`}>
          <span aria-hidden="true" className="size-2.5 border-2 border-accent-ink bg-blue" />
          Formatiq
        </Link>

        <nav aria-label="Primary" className="hidden gap-1 md:flex">
          {NAV_LINKS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className={`rounded-[4px] border-[3px] border-transparent px-3 py-1.5 text-sm font-bold text-foreground transition-colors hover:border-border aria-[current]:border-border aria-[current]:bg-yellow aria-[current]:text-accent-ink`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="Formatiq on GitHub (opens in a new tab)" className={`${iconButton} max-md:hidden`}>
            <GithubMark className="size-5" />
          </a>
          <ThemeToggle />
          <button type="button" onClick={scrollToTool} className={`${cta} max-md:hidden`}>
            Paste your post
          </button>
          <button
            ref={toggleRef}
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
            className={`${iconButton} md:hidden`}
          >
            {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-y-[3px] border-border bg-background motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 motion-safe:duration-200 md:hidden"
      >
        <div className="section-container flex flex-col gap-3 py-4">
          {NAV_LINKS.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className={`${raised} flex min-h-11 items-center bg-card px-4 font-bold text-foreground`}>
              {label}
            </a>
          ))}
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)} className={`${raised} flex min-h-11 items-center gap-2 bg-card px-4 font-bold text-foreground`}>
            <GithubMark className="size-5" />
            GitHub
          </a>
          <button type="button" onClick={paste} className={`${cta} min-h-11`}>
            Paste your post
          </button>
        </div>
      </nav>
    </header>
  );
}