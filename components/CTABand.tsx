import PasteCTABtn from "./PasteCTABtn";

export default function CTABand() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="bg-yellow py-14 text-accent-ink lg:py-20"
    >
      <div className="section-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-2xl space-y-2">
          <h2
            id="cta-heading"
            className="text-balance font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.05] tracking-tight"
          >
            Ready to format a post?
          </h2>
          <p className="max-w-[46ch] text-pretty text-base font-semibold leading-relaxed sm:text-lg">
            Paste, check the Unicode output, and copy right in your browser. No
            account needed.
          </p>
        </div>

        <PasteCTABtn
          size="xl"
          className="border-black bg-[#fffdf5] text-black shadow-[6px_6px_0_#000] hover:bg-white focus-visible:outline-black"
        />
      </div>
    </section>
  );
}
