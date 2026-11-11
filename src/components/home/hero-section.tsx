
import Image from "next/image";
import Link from "next/link";

const heroFeatures = [
  "No app required",
  "Custom branded",
  "Easy customer access",
];

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path
        d="M5 19 19 5M7 5h12v12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-[var(--gold)]"
    >
      <path
        d="m5 12 4 4L19 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NFCDisplayShowcase() {
  return (
    <div className="relative min-w-0">
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-5 rounded-[3rem] bg-[#1d6045]/15 blur-3xl"
      />

      {/* Hero image */}
      <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[#0a211a] shadow-[0_25px_80px_rgba(0,0,0,0.15)]">
        <div className="relative aspect-[16/11] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[5/4]">
          <Image
            src="/images/hero/tapbayan-hero.png"
            alt="Tapbayan NFC acrylic display and smartphone showcasing a premium smart business connection experience"
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover object-center"
          />

          {/* Subtle gradient for readability */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071a15]/55 via-transparent to-transparent"
          />

          {/* Image label */}
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e2c994]">
              Tapbayan Smart NFC Solutions
            </p>

            <h2 className="mt-2 text-lg font-semibold tracking-tight text-white sm:text-xl">
              Connect beyond the physical.
            </h2>
          </div>
        </div>
      </div>

      <p className="mt-4 text-center text-xs leading-6 text-[var(--muted)]">
        Product concept visualization.
        Final customization subject to confirmation.
      </p>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative isolate flex items-center overflow-hidden bg-[var(--background)]">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-[#1d6045]/20 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#c9a86a]/10 blur-[120px]"
      />

      <div className="container-custom grid min-w-0 items-center gap-10 py-12 sm:gap-12 sm:py-14 lg:grid-cols-2 lg:gap-14 lg:py-16">
        {/* Left: Hero content */}
        <div className="min-w-0 max-w-2xl">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[var(--border-strong)] px-4 py-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--gold)]" />

            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
              Smart NFC Solutions
            </span>
          </div>

          <h1 className="hero-title text-[var(--foreground)]">
            One tap.
            <span className="heading-highlight text-gradient-gold">
              More possibilities.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-[var(--muted)] sm:text-lg">
            Turn everyday customer interactions into
            opportunities for more reviews, stronger
            engagement, and lasting connections with
            premium NFC solutions designed for your business.
          </p>

          {/* CTA buttons */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[var(--gold)] px-7 py-4 text-center text-sm font-bold text-[#071a15] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
            >
              Get Your Custom NFC Solution
              <ArrowIcon />
            </Link>

            <Link
              href="/how-it-works"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[var(--border-strong)] px-7 py-4 text-center text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
            >
              See How It Works
            </Link>
          </div>

          {/* Features */}
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-[var(--border)] pt-7">
            {heroFeatures.map((feature) => (
              <span
                key={feature}
                className="flex items-center gap-2 text-xs font-medium text-[var(--muted)]"
              >
                <CheckIcon />
                {feature}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Hero image */}
        <NFCDisplayShowcase />
      </div>
    </section>
  );
}
