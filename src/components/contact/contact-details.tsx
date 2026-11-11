
import Link from "next/link";

const contactOptions = [
  {
    number: "01",
    title: "Business Inquiries",
    description:
      "Interested in a customized NFC display for your business? Tell us about your requirements through our inquiry form.",
    label: "Send an Inquiry",
    href: "/contact#inquiry-form",
  },
  {
    number: "02",
    title: "Product Customization",
    description:
      "Explore available branding options, display concepts, and possible NFC destinations for your business.",
    label: "Explore Products",
    href: "/products",
  },
  {
    number: "03",
    title: "Industry Solutions",
    description:
      "Discover how smart NFC displays could fit hotels, cafés, restaurants, salons, and local businesses.",
    label: "View Solutions",
    href: "/solutions",
  },
];

export function ContactDetails() {
  return (
    <section
      aria-labelledby="contact-details-heading"
      className="w-full"
    >
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
          Connect With Tapbayan
        </p>

        <h2
          id="contact-details-heading"
          className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)] sm:text-3xl"
        >
          Start a conversation.
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">
          Whether you are exploring NFC technology or planning
          a customized display, discover the right next step
          for your business.
        </p>
      </div>

      <div className="grid gap-4">
        {contactOptions.map((option) => (
          <article
            key={option.number}
            className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--gold)]/40 sm:p-7"
          >
            <div className="flex items-start gap-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--gold)]/25 bg-[var(--background-soft)] text-xs font-bold text-[var(--gold)]">
                {option.number}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
                  {option.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {option.description}
                </p>

                <Link
                  href={option.href}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--gold)] transition-opacity hover:opacity-75 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold)]"
                >
                  {option.label}

                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-[var(--gold)]/20 bg-[var(--background-soft)] p-6">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--gold)]">
          Built Around Your Business
        </p>

        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          Tapbayan is developing customizable smart NFC display
          solutions. Product specifications, pricing, and
          availability can be discussed through an inquiry.
        </p>
      </div>
    </section>
  );
}
