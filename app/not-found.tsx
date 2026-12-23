import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="flex flex-1 items-center justify-center bg-background px-4 py-16"
    >
      <div className="brutal-card w-full max-w-md overflow-hidden">
        <div className="flex items-center justify-between border-b-[3px] border-border bg-pink px-5 py-2.5 text-accent-ink">
          <span className="font-mono text-xs font-bold uppercase tracking-wider">
            Error 404
          </span>
          <span className="font-mono text-xs font-bold uppercase tracking-wider">
            Not found
          </span>
        </div>
        <div className="space-y-5 p-6 sm:p-8">
          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl">
            Page not found
          </h1>
          <p className="font-sans text-base leading-relaxed text-muted-foreground">
            That address is not part of Formatiq.
          </p>
          <Link
            href="/"
            className="brutal-press-sm inline-flex h-11 items-center justify-center rounded-[4px] border-[3px] border-border bg-yellow px-5 font-sans text-sm font-bold text-accent-ink shadow-[4px_4px_0_var(--shadow-color)] hover:bg-[#ffe14d]"
          >
            Return to Formatiq
          </Link>
        </div>
      </div>
    </main>
  );
}
