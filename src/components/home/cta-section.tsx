
import Link from "next/link";

export function CTASection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="section-padding bg-[var(--background)]"
    >
      <div className="container-custom">
        <div className="relative isolate overflow-hidden rounded-feature border border-[#c9a86a]/25 bg-[#0b291f] px-6 py-16 text-center sm:px-12 sm:py-20 lg:py-24">
          {/* Decorative background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-32 -z-10 h-80 w-80 rounded-full bg-[#2d7652]/30 blur-[90px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -right-20 -z-10 h-96 w-96 rounded-full bg-[#c9a86a]/10 blur-[100px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(201,168,106,0.22) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="mx-auto max-w-3xl">
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.22em] text-[#e2c994]">
              Let&apos;s Grow Your Connections
            </p>

            <h2
              id="cta-heading"
              className="cta-title text-white"
            >
              Ready to make every
              <span className="block text-[#e2c994]">
                customer interaction count?
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-[#c5d2c8] sm:text-base">
              Give your business a smarter way to connect with
              customers. Tell us what you need, and let&apos;s
              explore the right NFC solution for your brand.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-xl bg-[#c9a86a] px-8 py-4 text-sm font-bold text-[#071a15] transition-all duration-200 hover:bg-[#e2c994] sm:w-auto"
              >
                Get a Custom Quote
                <span aria-hidden="true">↗</span>
              </Link>

              <Link
                href="/products"
                className="inline-flex min-h-13 w-full items-center justify-center rounded-xl border border-[#c9a86a]/40 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
              >
                Explore Our Products
              </Link>
            </div>

            <p className="mt-9 text-xs text-[#aebfb3]">
              Custom branding. Simple setup. Smarter customer connections.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
